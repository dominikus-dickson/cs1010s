/* Python jalan di sini, terpisah dari tampilan, jadi bisa dimatiin kalau macet */
importScripts('pyodide-0.27.8/pyodide.js');
let run;
const ready=(async()=>{const py=await loadPyodide({indexURL:new URL('pyodide-0.27.8/',location.href).href});
 const r=await fetch('engine.py');if(!r.ok)throw new Error('engine.py '+r.status);
 py.runPython(await r.text());run=py.globals.get('run');postMessage({ready:true})})();
ready.catch(e=>postMessage({fail:String(e)}));
onmessage=async({data:{id,code,asks}})=>{try{await ready;postMessage({id,res:JSON.parse(run(code,JSON.stringify(asks)))})}catch(e){postMessage({id,fail:String(e)})}};
