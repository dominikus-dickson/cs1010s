// Python yang sama persis dengan yang dipakai app, tapi jalan di node
import {loadPyodide} from '../app/pyodide-0.27.8/pyodide.mjs';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const py=await loadPyodide({indexURL:fileURLToPath(new URL('../app/pyodide-0.27.8/',import.meta.url))});
py.runPython(readFileSync(new URL('../app/engine.py',import.meta.url),'utf8'));
const f=py.globals.get('run');
export const run=(code,asks={})=>JSON.parse(f(code,JSON.stringify(asks)));
export const version=py.runPython('import sys;sys.version.split()[0]');
