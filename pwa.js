/* Offline setup is separate from the game and never interrupts a campaign. */
(()=>{
  if(!('serviceWorker' in navigator))return;
  const bar=document.createElement('div');
  bar.setAttribute('role','status');
  bar.style.cssText='position:fixed;z-index:20;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);transform:translateX(-50%);max-width:90vw;background:#342016;color:#f9e3b8;border:1px solid #d3ab73;border-radius:6px;padding:8px 12px;font:14px Georgia,serif;text-align:center;pointer-events:none;box-shadow:0 2px 8px #0005;display:none';
  document.body.appendChild(bar);
  let hideTimer,checking=false,registration;
  function show(message,ms=0){clearTimeout(hideTimer);bar.textContent=message;bar.style.display='block';if(ms)hideTimer=setTimeout(()=>bar.style.display='none',ms);}
  function verify(worker){
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timeout=setTimeout(()=>{channel.port1.close();reject(Error('Offline check timed out'));},90000);
      channel.port1.onmessage=e=>{clearTimeout(timeout);channel.port1.close();resolve(e.data);};
      worker.postMessage({type:'CROWN_OFFLINE_STATUS'},[channel.port2]);
    });
  }
  async function check(){
    if(checking||!registration?.active)return;
    checking=true;
    try{
      const result=await verify(registration.active);
      if(result.ready){
        let prior=null;try{prior=localStorage.getItem('crown.offlineReady');localStorage.setItem('crown.offlineReady',result.version);}catch{}
        if(registration.waiting)show('Update ready. Close and reopen Crown after your campaign.',7000);
        else if(prior!==result.version||bar.style.display!=='none')show('Ready for offline play',6500);
        if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
      }else show('Offline files incomplete. Reconnect and reopen Crown.');
    }catch{show('Offline check failed. Reconnect and reopen Crown.');}
    finally{checking=false;}
  }
  function watch(worker){
    if(!worker)return;
    const state=()=>{
      if(worker.state==='installed'&&navigator.serviceWorker.controller)show('Update ready. Close and reopen Crown after your campaign.',7000);
      if(worker.state==='activated')check();
      if(worker.state==='redundant'&&!registration?.active)show('Offline setup failed. Reconnect and reopen Crown.');
    };
    worker.addEventListener('statechange',state);state();
  }
  navigator.serviceWorker.addEventListener('controllerchange',()=>check());
  if(!navigator.serviceWorker.controller)show('Preparing offline play…');
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
    registration=reg;
    watch(reg.installing);watch(reg.waiting);
    reg.addEventListener('updatefound',()=>watch(reg.installing));
    navigator.serviceWorker.ready.then(()=>check());
    if(reg.active)check();
    if(navigator.onLine)reg.update().catch(()=>{});
    window.addEventListener('online',()=>{reg.update().catch(()=>{});check();});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine)reg.update().catch(()=>{});});
  }).catch(()=>show('Offline setup unavailable. Reconnect and reopen Crown.'));
})();
