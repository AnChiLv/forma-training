'use strict';
let cacheMessage='本地文件版 · 已包含图谱和动图';
function updateStatus(msg){
 cacheMessage=msg;for(const p of $$('[data-offline]'))p.textContent=msg
}
if(location.protocol!=='file:'){
 updateStatus('正在准备离线内容…');
 if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async reg=>{
   await navigator.serviceWorker.ready;updateStatus('离线内容已就绪 · 建议先开一次飞行模式验证');
   reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',()=>{if(reg.waiting)updateStatus('发现新版本，请关闭所有 Forma 窗口后重开。')}));
  }).catch(()=>updateStatus('此处未能启用离线功能。请联网使用，或切换至 Safari 重新打开。'));
  setTimeout(()=>{if(cacheMessage.includes('准备'))updateStatus('尚未确认缓存完成，请联网使用。')},25000);
 }else updateStatus('当前环境没有离线缓存能力，请联网使用。')
}
startApp();
