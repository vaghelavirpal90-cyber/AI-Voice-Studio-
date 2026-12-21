import { KokoroTTS } from 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm';
let tts=null,loading=null;
const send=(data)=>self.postMessage(data);
async function init(){
 if(tts)return;
 if(loading)return loading;
 loading=(async()=>{
  send({type:'progress',message:'Loading compact voice model in background…',progress:5});
  tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-ONNX',{
   dtype:'q8',device:'wasm',
   progress_callback:p=>{
    if(p.status==='progress'&&p.total)send({type:'progress',message:'Downloading voice model… '+Math.round(p.progress)+'%',progress:Math.min(88,8+p.progress*.8)});
    else if(p.status==='done')send({type:'progress',message:'Model downloaded. Preparing background engine…',progress:90});
   }
  });
  send({type:'progress',message:'Voice engine ready.',progress:100});
 })();
 try{await loading}finally{loading=null}
}
self.onmessage=async(event)=>{
 const m=event.data||{};
 if(m.type==='init'){
  try{await init();send({type:'ready'})}catch(e){send({type:'error',id:m.id,error:e?.message||String(e)})}
 }else if(m.type==='generate'){
  try{
   await init();
   send({type:'progress',message:'Generating audio in background…',progress:12});
   const result=await tts.generate(m.text,{voice:m.voice,speed:m.speed});
   const blob=result?.toBlob?.();
   if(!blob||!blob.size)throw new Error('The voice engine returned empty audio.');
   const buffer=await blob.arrayBuffer();
   send({type:'result',id:m.id,buffer},[buffer]);
  }catch(e){send({type:'error',id:m.id,error:e?.message||String(e)})}
 }
};
