'use strict';
(() => {
  let serial=0, pending=null;
  const CHUNK=144*1024, LIMIT=128*1024*1024;
  const fail=(message)=>new Error(message);
  const error='ماقدرناش نحفظ الملف. جرّب مكان حفظ تاني أو مساحة أكبر.';
  const readChunk=(blob)=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',',2)[1]);r.onerror=()=>no(fail(error));r.readAsDataURL(blob);});
  window.copyCodeExportDone=(token,status)=>{
    if(!pending||pending.token!==token)return;
    const p=pending; pending=null;
    if(status==='saved') p.ok();
    else p.no(fail(status==='cancelled'?'الحفظ اتلغى. اضغط احفظ النتيجة لو عايز تختار مكان تاني.':error));
  };
  window.copyCodeSaveToAndroid=async(blob,name,type)=>{
    if(blob.size>LIMIT) throw fail('النتيجة أكبر من ١٢٨ ميجابايت. جرّب صفحات أقل.');
    if(pending||!window.CopyCodeAndroid) throw fail(error);
    const token=++serial, bridge=window.CopyCodeAndroid;
    if(!bridge.begin(token,name,type,blob.size)) throw fail(error);
    try {
      for(let at=0;at<blob.size;at+=CHUNK){
        const b64=await readChunk(blob.slice(at,Math.min(blob.size,at+CHUNK)));
        if(!b64||!bridge.append(token,b64)) throw fail(error);
      }
      await new Promise((ok,no)=>{
        pending={token,ok,no};
        if(!bridge.finish(token)){pending=null;no(fail(error));}
      });
    }catch(e){bridge.abort(token);throw e;}
  };
})();
