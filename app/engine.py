"""Mesin perekam: jalanin kode, catat keadaan tiap baris selesai, dan dari mana ke mana nilainya pindah.

Satu langkah = satu baris yang selesai dijalanin, atau satu fungsi yang baru dipanggil.
"""
import ast
import io
import json
import linecache
import re
import sys
import traceback

FN = 'latihan.py'
MAX_STEPS = 1000       # langkah yang disimpan buat ditonton
MAX_LINES = 60_000     # baris yang boleh jalan sebelum dianggap gak selesai
MAX_OUT = 20_000
KOTAK = 24             # tuple dan list yang digambar paling banyak sekaligus
ISI = 12               # isi satu kotak yang digambar
DEEP = 12              # panggilan yang ditampilin sekaligus. sisanya diringkas jadi satu angka


class Kelamaan(BaseException):
    pass


class Out(io.TextIOBase):
    def __init__(self):
        self.s = ''
        self.echo = []       # bagian output yang asalnya dari input(): pertanyaan dan ketikannya

    def writable(self):
        return True

    def write(self, t):
        self.s += t
        if len(self.s) > MAX_OUT:
            self.s = self.s[:MAX_OUT]
            raise Kelamaan('output')
        return len(t)


SRC = None              # kode yang lagi jalan. dipakai buat nampilin lambda persis kayak yang ditulis


def lam(c):
    """Potongan kode asli dari satu lambda. Kalau ada beberapa di satu baris, dicocokin dari posisi isinya."""
    at = [(a, x) for a, _, x, _ in c.co_positions() if a and x is not None][1:] or [(c.co_firstlineno, 0)]
    for n in ast.walk(SRC.tree) if SRC else ():
        b = getattr(n, 'body', None)
        if isinstance(n, ast.Lambda) and n.lineno == n.end_lineno == at[-1][0] and b.col_offset <= at[-1][1] < b.end_col_offset:
            deep = [x for x in ast.walk(b) if isinstance(x, ast.Lambda) and x.body.col_offset <= at[-1][1] < x.body.end_col_offset]
            if not deep:
                return n
    return None


def show(v):
    try:
        if callable(v) and hasattr(v, '__name__'):
            n = lam(v.__code__) if v.__name__ == '<lambda>' else None
            return SRC.text(SRC.span(n)) if n else v.__name__
        r = re.sub(r' at 0x[0-9a-fA-F]+>', '>', repr(v))
    except Exception:
        r = '<' + type(v).__name__ + '>'
    return r if len(r) <= 60 else r[:57] + '...'


class Source:
    """Peta dari baris ke statement, dan posisi potongan kode dalam hitungan huruf."""

    def __init__(self, code):
        self.tree = ast.parse(code, FN)
        self.lines = code.split('\n')
        self.at = {}
        for n in ast.walk(self.tree):
            if isinstance(n, ast.stmt):
                body = getattr(n, 'body', None)
                last = (body[0].lineno - 1) if isinstance(body, list) and body else n.end_lineno
                for ln in range(n.lineno, max(last, n.lineno) + 1):
                    old = self.at.get(ln)
                    if old is None or n.lineno >= old.lineno:
                        self.at[ln] = n

    def col(self, line, byte):
        return len(self.lines[line - 1].encode()[:byte].decode(errors='ignore'))

    def span(self, a, b=None):
        b = b or a
        if a.lineno != b.end_lineno:
            return None
        return [a.lineno, self.col(a.lineno, a.col_offset), self.col(a.lineno, b.end_col_offset)]

    def text(self, sp):
        return self.lines[sp[0] - 1][sp[1]:sp[2]] if sp else ''

    def start(self, line):
        n = self.at.get(line)
        return n.lineno if n else line


def kind(n):
    if n is None:
        return 'other'
    if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef)):
        return 'def'
    if isinstance(n, ast.ClassDef):
        return 'class'
    if isinstance(n, (ast.Assign, ast.AugAssign, ast.AnnAssign)):
        return 'assign'
    if isinstance(n, ast.Return):
        return 'return'
    if isinstance(n, (ast.If, ast.While)):
        return type(n).__name__.lower()
    if isinstance(n, (ast.For, ast.Break, ast.Continue)):
        return type(n).__name__.lower()
    if isinstance(n, ast.Expr) and isinstance(n.value, ast.Call):
        f = n.value.func
        return 'print' if isinstance(f, ast.Name) and f.id == 'print' else 'expr'
    return 'other'


def stored(n):
    """Nama variabel yang diisi statement ini."""
    if isinstance(n, ast.Assign):
        roots = n.targets
    elif isinstance(n, (ast.AugAssign, ast.AnnAssign, ast.For)):
        roots = [n.target]
    else:
        return []
    out = []
    for r in roots:
        for x in ast.walk(r):
            if isinstance(x, ast.Name) and isinstance(x.ctx, ast.Store) and x.id not in out:
                out.append(x.id)
    return out


def boxes(heap, seen, v):
    """Nomor kotaknya di heap kalau v itu tuple atau list. Yang sama selalu dapet nomor yang sama.
    List kosong tetap digambar, soalnya dia masih bisa diisi."""
    if type(v) not in (tuple, list) or v == ():
        return None
    if id(v) in seen:
        return seen[id(v)]
    if len(heap) >= KOTAK:
        return None
    i = seen[id(v)] = len(heap)
    heap.append([])
    row = []
    for x in v[:ISI]:
        r = boxes(heap, seen, x)
        row.append(show(x) if r is None else r)
    heap[i] = row + ['...'] * (len(v) > ISI)
    return i


class Tracer:
    def __init__(self, src, out):
        self.src, self.out = src, out
        self.steps, self.stack = [], []
        self.lines = self.ids = self.mark = 0
        self.full = False
        self.ret = None       # nilai yang baru dibalikin fungsi, belum dipakai pemanggil
        self.crash = None
        self.busy = False
        self.old = {}         # isi tiap list di langkah sebelumnya

    # ---- isi layar pada satu saat
    def snap(self):
        fr, st, heap, seen, keep = [], self.stack, [], {}, []
        if len(st) > DEEP:      # rekursi dalam: kode utama, 3 panggilan pertama, sama yang paling baru
            st = st[:4] + st[4 - DEEP:]
        for f in st:
            vs = []
            for k, v in list(f['frame'].f_locals.items()):
                if k.startswith('__') or type(v).__name__ in ('module', 'type'):
                    continue
                if f['id'] == 0 and callable(v) and getattr(v, '__name__', k) == k:
                    continue       # fungsi yang dibikin def gak usah ditampilin. yang dikasih nama lain ditampilin
                keep.append(v)
                r = boxes(heap, seen, v)
                vs.append([k, show(v)] if r is None else [k, show(v), r])
            fr.append({'id': f['id'], 'fn': f['name'], 'line': f['line'], 'vars': vs})
        if not heap:
            self.old = {}
            return {'frames': fr}
        res, lists = {'frames': fr, 'heap': heap}, {}

        def walk(v):
            if id(v) in seen and id(v) not in lists:
                lists[id(v)] = list(map(show, v[:ISI])) if type(v) is list else None
                for x in v[:ISI]:
                    walk(x)
        for v in keep:
            walk(v)
        op = sorted(seen[i] for i, r in lists.items() if r is not None)
        if op:
            res['open'] = op
            # isi yang beda dari langkah sebelumnya: [nomor kotak, nomor isi]
            new = [[seen[i], k] for i, r in lists.items() if r is not None and self.old.get(i) is not None
                   for k, x in enumerate(r) if k >= len(self.old[i]) or self.old[i][k] != x]
            if new:
                res['ubah'] = new
        self.old = lists
        return res

    def skip(self):
        return {'skip': len(self.stack) - DEEP} if len(self.stack) > DEEP else {}

    def emit(self, k, line, **kw):
        if len(self.steps) >= MAX_STEPS:
            self.full = True
            return
        self.busy = True
        self.steps.append({'k': k, 'l': line, **self.snap(), 'out': len(self.out.s), **self.skip(), **kw})
        self.busy = False
        self.mark = len(self.out.s)

    def rec(self, frame):
        for f in reversed(self.stack):
            if f['frame'] is frame:
                return f
        return None

    # ---- satu statement selesai
    def finish(self, f, returned=None, to=0):
        line = f['line']
        if not line:
            return
        n = self.src.at.get(line)
        k, kw, fly = kind(n), {}, []
        loc = f['frame'].f_locals
        names = [x for x in stored(n) if x in loc]
        if f['name'] == '<lambda>':
            k, names = 'return', []
        elif k in ('expr', 'assign', 'other') and not names:      # l.append(4), l[0] = 9, del l[0]
            t = n.value.func if isinstance(n, ast.Expr) and isinstance(n.value, ast.Call) else \
                n.targets[0] if isinstance(n, (ast.Assign, ast.Delete)) else getattr(n, 'target', None)
            while isinstance(t, (ast.Attribute, ast.Subscript)):
                t = t.value
            if isinstance(t, ast.Name) and type(loc.get(t.id)) is list:
                kw['isi'] = [t.id, show(loc[t.id])]
        if names:
            kw['set'] = names
        if k in ('def', 'class'):
            kw['name'] = n.name
        if k in ('if', 'while', 'for'):
            kw['taken'] = n.body[0].lineno <= to <= n.body[-1].end_lineno
        new = self.out.s[self.mark:]
        if k == 'print' and new.strip('\n') and n.value.args:
            sp = self.src.span(n.value.args[0], n.value.args[-1])
            text = new.rstrip('\n').split('\n')[-1]
            if sp:
                fly.append({'from': sp, 'out': True, 'text': text, 'same': self.src.text(sp) == text})
        if k == 'assign' and len(names) == 1 and isinstance(getattr(n, 'targets', [n.__dict__.get('target')])[0], ast.Name):
            v = n.value
            text = show(loc[names[0]])
            to = {'f': f['id'], 'v': names[0], 'text': text}
            r = self.ret
            if isinstance(n, ast.Assign) and isinstance(v, ast.Call) and isinstance(v.func, ast.Name) and r and r['fn'] == v.func.id:
                fly.append({**to, 'from': r['span'] or 'exit', 'exit': r['id'], 'same': False})
            else:
                sp = self.src.span(v)
                if sp:
                    fly.append({**to, 'from': sp, 'same': self.src.text(sp) == text})
        if fly:
            kw['fly'] = fly
        if returned is not None:
            kw['ret'] = returned
            kw['implicit'] = k != 'return'
        self.ret = None
        self.emit(k, line, **kw)
        f['line'] = 0

    # ---- argumen yang masuk ke parameter
    def arguments(self, caller, rec):
        """Cocokin potongan kode argumen di baris pemanggil dengan nama parameternya."""
        code = caller.f_code
        pos = list(code.co_positions())[caller.f_lasti // 2]
        if None in pos:
            return []
        line, end, a, b = pos
        call = next((x for x in ast.walk(self.src.tree) if isinstance(x, ast.Call)
                     and (x.lineno, x.end_lineno, x.col_offset, x.end_col_offset) == (line, end, a, b)), None)
        if not call or any(isinstance(x, ast.Starred) for x in call.args) or not isinstance(call.func, ast.Name):
            return []
        # yang dipanggil di baris itu bisa jadi map, dan map yang manggil fungsi ini
        who = caller.f_locals.get(call.func.id, caller.f_globals.get(call.func.id))
        if getattr(who, '__code__', None) is not rec['frame'].f_code:
            return []
        c = rec['frame'].f_code
        params = c.co_varnames[:c.co_argcount]
        pairs = list(zip(params, call.args)) + [(k.arg, k.value) for k in call.keywords if k.arg in params]
        out = []
        for name, node in pairs:
            sp = self.src.span(node)
            if sp:
                text = show(rec['frame'].f_locals[name])
                out.append({'from': sp, 'f': rec['id'], 'v': name, 'text': text, 'same': self.src.text(sp) == text})
        return out

    def __call__(self, frame, event, arg):
        if self.busy or frame.f_code.co_filename != FN:
            return None
        c = frame.f_code
        if event == 'call':
            if c.co_name != '<module>' and (not c.co_flags & 1 or c.co_name in ('<genexpr>', '<listcomp>', '<dictcomp>', '<setcomp>')):
                return None
            top = c.co_name == '<module>'
            f = {'id': self.ids, 'name': c.co_name, 'frame': frame, 'line': 0, 'exc': False}
            self.ids += 1
            caller = self.stack[-1] if self.stack else None
            self.stack.append(f)
            if not top:
                fly = self.arguments(caller['frame'], f) if caller and frame.f_back is caller['frame'] else []
                params = list(c.co_varnames[:c.co_argcount])
                self.emit('call', c.co_firstlineno, set=params, fly=fly, by=caller['line'] if caller else 0)
            return self
        f = self.rec(frame)
        if f is None:
            return self
        if event == 'line':
            self.lines += 1
            if self.lines > MAX_LINES:
                raise Kelamaan('baris')
            f['exc'] = False
            new = self.src.start(frame.f_lineno)
            n = self.src.at.get(new)
            if new == f['line'] and n is not None and n.end_lineno > n.lineno and not hasattr(n, 'body'):
                return self       # satu statement yang ditulis di beberapa baris
            self.finish(f, to=new)
            f['line'] = new
        elif event == 'exception':
            f['exc'] = True
            if self.crash is None or self.crash[0] is not arg[1]:
                self.busy = True
                self.crash = (arg[1], {'k': 'error', 'l': f['line'], **self.snap(), 'out': len(self.out.s), **self.skip()})
                self.busy = False
        elif event == 'return':
            if not f['exc']:
                if f['name'] == '<module>':
                    self.finish(f)
                else:
                    n = self.src.at.get(f['line'])
                    sp = self.src.span(n.value) if isinstance(n, ast.Return) and n.value else None
                    if f['name'] == '<lambda>':
                        n = lam(frame.f_code)
                        sp = self.src.span(n.body) if n else None
                    self.finish(f, show(arg))
                    self.ret = {'fn': f['name'], 'id': f['id'], 'span': sp}
            self.stack.remove(f)
        return self


def problem(e, limit=None):
    """Pesan error persis kayak Python di terminal, cuma isi mesinnya dibuang."""
    if isinstance(e, Kelamaan):
        return {'type': 'Kelamaan', 'msg': str(e), 'line': 0, 'text': ''}
    if isinstance(e, SyntaxError) and e.filename == FN:
        text = ''.join(traceback.format_exception_only(type(e), e))
        return {'type': type(e).__name__, 'msg': e.msg, 'line': e.lineno or 0, 'text': text.rstrip()}
    te = traceback.TracebackException(type(e), e, e.__traceback__)
    keep = [x for x in te.stack if x.filename == FN]
    te.stack = traceback.StackSummary.from_list(keep)
    return {'type': type(e).__name__, 'msg': str(e), 'line': keep[-1].lineno if keep else 0,
            'text': ''.join(te.format(chain=False)).rstrip()}


def typed(answers):
    """input() yang jawabannya udah disiapin. Pertanyaan dan ketikannya ikut muncul, kayak di terminal."""
    left = [str(x) for x in answers]

    def ask_user(prompt=''):
        o, a = sys.stdout, len(sys.stdout.s)
        o.write(str(prompt))
        if not left:
            raise EOFError('EOF when reading a line')
        v = left.pop(0)
        o.write(v + '\n')
        o.echo.append([a, len(o.s)])
        return v
    ask_user.__name__ = 'input'
    return ask_user


class TupleBaru(ast.NodeTransformer):
    """Python ngehemat: dua tuple yang ditulis sama persis dijadiin satu kotak, jadi `is` jawabnya True.
    Di CS1010S hematnya dianggap gak ada. Di sini tiap tuple yang ditulis selalu bikin kotak baru."""

    def visit_Tuple(self, n):
        self.generic_visit(n)
        if not isinstance(n.ctx, ast.Load) or not n.elts:
            return n
        new = ast.Call(ast.Name('.tuple', ast.Load()), [ast.List(n.elts, ast.Load())], [])
        for x in (new, new.func, new.args[0]):
            ast.copy_location(x, n)
        return new


def space(answers, pre=''):
    """Tempat kosong buat jalanin satu program. pre = fungsi yang udah disediain soal."""
    b = __builtins__.__dict__ if hasattr(__builtins__, '__dict__') else __builtins__
    ns = {'__name__': '__main__', '__builtins__': {**b, 'input': typed(answers), '.tuple': tuple}}
    if pre:
        exec(compile(pre, '<soal>', 'exec'), ns)
    return ns


def facts(tree):
    """Isi kode yang dipakai buat ngecek jawaban."""
    W = list(ast.walk(tree))
    return {
        'consts': [repr(x.value) for x in W if isinstance(x, ast.Constant)],
        'calls': [x.func.id for x in W if isinstance(x, ast.Call) and isinstance(x.func, ast.Name)],
        'methods': [x.func.attr for x in W if isinstance(x, ast.Call) and isinstance(x.func, ast.Attribute)],
        'defs': [x.name for x in W if isinstance(x, ast.FunctionDef)],
        'syntax': sorted({type(x).__name__.lower() for x in W}),
        # fungsi mana yang manggil dirinya sendiri, dan mana yang isinya pengulangan
        'rec': [x.name for x in W if isinstance(x, ast.FunctionDef) and any(
            isinstance(y, ast.Call) and isinstance(y.func, ast.Name) and y.func.id == x.name for y in ast.walk(x))],
        'loop': [x.name for x in W if isinstance(x, ast.FunctionDef) and any(isinstance(y, (ast.For, ast.While)) for y in ast.walk(x))],
        # loop di dalam loop: [baris luar, nama luar, baris dalam, nama dalam]. dipakai tampilan grid
        'nest': [[x.lineno, x.target.id, y.lineno, y.target.id] for x in W if isinstance(x, ast.For) and isinstance(x.target, ast.Name)
                 for y in x.body if isinstance(y, ast.For) and isinstance(y.target, ast.Name)],
        # fungsi apa aja yang dipanggil di dalam tiap fungsi
        'isi': {x.name: sorted({y.func.id for y in ast.walk(x) if isinstance(y, ast.Call) and isinstance(y.func, ast.Name)})
                for x in W if isinstance(x, ast.FunctionDef)},
        # fungsi yang ngambil isi pakai [ ]
        'intip': [x.name for x in W if isinstance(x, ast.FunctionDef) and any(isinstance(y, ast.Subscript) for y in ast.walk(x))],
        'returns': sum(isinstance(x, ast.Return) and x.value is not None for x in W),
        'sets': [[stored(x), sorted({y.id for y in ast.walk(x.value) if isinstance(y, ast.Name)}
                                    | (set(stored(x)) if isinstance(x, ast.AugAssign) else set()))]
                 for x in W if isinstance(x, (ast.Assign, ast.AugAssign))],
    }


def run(code, asks='{}'):
    global SRC
    SRC = None
    asks = json.loads(asks)
    code = code.replace('\r\n', '\n')
    linecache.cache[FN] = (len(code), None, [x + '\n' for x in code.split('\n')], FN)
    out = Out()
    res = {'steps': [], 'out': '', 'error': None, 'full': False, 'defs': [], 'calls': {}, 'vars': {}, 'facts': None, 'echo': [], 'tries': [], 'tukar': {}, 'habis': []}
    try:
        src = SRC = Source(code)
        prog = ast.parse(code, FN)
        for x in ast.walk(prog):      # `except:` kosong gak boleh nelan sinyal berhenti dari Tracer
            if isinstance(x, ast.ExceptHandler) and x.type is None:
                x.type = ast.copy_location(ast.Name('Exception', ast.Load()), x)
        prog = compile(TupleBaru().visit(prog), FN, 'exec')
    except (SyntaxError, ValueError) as e:
        res['error'] = problem(e)
        return json.dumps(res)
    res['facts'] = facts(src.tree)
    res['defs'] = [[n.name, n.lineno] for n in ast.walk(src.tree) if isinstance(n, ast.FunctionDef)]
    tr = Tracer(src, out)
    ns = space(asks.get('inp', []), asks.get('pre', ''))
    old, limit = sys.stdout, sys.getrecursionlimit()
    sys.stdout = out
    sys.setrecursionlimit(400)
    try:
        sys.settrace(tr)
        exec(prog, ns)
    except BaseException as e:
        sys.settrace(None)
        res['error'] = problem(e)
        if tr.crash and tr.crash[0] is e and len(tr.steps) < MAX_STEPS:
            tr.steps.append({**tr.crash[1], 'l': res['error']['line'] or tr.crash[1]['l']})
    finally:
        sys.settrace(None)
    res.update(steps=tr.steps, out=out.s, full=tr.full, echo=out.echo)
    try:
        for name in asks.get('vars', []):
            res['vars'][name] = show(ns[name]) if name in ns else None
        if not res['error']:
            for expr in asks.get('calls', []):
                res['calls'][expr] = ask(lambda: eval(expr, ns))
            if asks.get('tukar'):      # cara nyimpen datanya diganti. kode yang rapi tetap jalan
                exec(compile(asks['tukar'], '<soal>', 'exec'), ns)
                for expr in asks.get('calls', []):
                    res['tukar'][expr] = ask(lambda: eval(expr, ns))
            for ready, do, look in asks.get('habis', []):      # siapin, jalanin, terus liat isi variabelnya
                room = dict(ns)

                def job():
                    exec(ready, room)
                    exec(do, room)
                r = ask(job)
                r['look'] = {} if r['error'] else {x: show(eval(x, room)) for x in look}
                res['habis'].append(r)
            for answers in asks.get('tries', []):      # program yang sama, ketikannya beda
                res['tries'].append(ask(lambda: exec(prog, space(answers))))
    finally:
        sys.stdout = old
        sys.setrecursionlimit(limit)
    return json.dumps(res)


def ask(job):
    out = sys.stdout = Out()
    n = 0

    def guard(frame, event, arg):
        nonlocal n
        n += 1
        if n > MAX_LINES:
            raise Kelamaan('baris')
        return guard
    try:
        sys.settrace(guard)
        v = job()
        sys.settrace(None)
        return {'got': show(v), 'out': out.s, 'echo': out.echo, 'error': None}
    except BaseException as e:
        sys.settrace(None)
        return {'got': None, 'out': out.s, 'echo': out.echo, 'error': problem(e)}
    finally:
        sys.settrace(None)
