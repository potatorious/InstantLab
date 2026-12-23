/* Shared, renderer-independent DevKit UI helpers. No automatic initialization. */
(function(global){'use strict';
 function section(panel,title){
  const el=document.createElement('details');el.style.cssText='border-top:1px solid #526477;padding-top:8px;min-width:0';
  const summary=document.createElement('summary');summary.textContent=title;
  const pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0;font:inherit';
  el.append(summary,pre);panel.append(el);return {el,pre};
 }

 function plot(samples,target){
  const ctx=target.getContext('2d');if(!ctx)return;
  const w=target.width,h=target.height,left=32,bottom=80,top=8;
  const max=Math.max(20,...samples.map(v=>v.ms))*1.05;
  const y=ms=>bottom-(bottom-top)*ms/max;
  ctx.fillStyle='#080e18';ctx.fillRect(0,0,w,h);ctx.font='10px monospace';
  ctx.strokeStyle='#b99b60';ctx.beginPath();ctx.moveTo(left,y(16.67));ctx.lineTo(w-5,y(16.67));ctx.stroke();
  ctx.fillStyle='#d8c08c';ctx.fillText('16.67',0,y(16.67)+3);
  ctx.fillStyle='#a3b9ce';ctx.fillText('0s',left,94);ctx.fillText('5s',w-20,94);ctx.fillText('ms',4,10);
  ctx.strokeStyle='#8fe4f5';ctx.beginPath();
  samples.forEach((v,i)=>{const x=left+(w-left-5)*Math.min(1,v.t/5000);if(i)ctx.lineTo(x,y(v.ms));else ctx.moveTo(x,y(v.ms));});ctx.stroke();
 }

 function group(panel,title,nodes,open=false){
  const d=document.createElement('details');d.open=open;d.style.cssText='border-top:1px solid #526477;padding-top:8px;min-width:0';
  const h=document.createElement('summary');h.textContent=title;const body=document.createElement('div');body.style.cssText='display:grid;gap:6px;margin-top:8px;min-width:0';d.append(h,body);panel.insertBefore(d,nodes[0]);body.append(...nodes);return d;
 }

function bindStatus(diagnosticsGroup,status){
 const heading=diagnosticsGroup.querySelector('summary');
 const statusBadge=document.createElement('span');statusBadge.style.cssText='float:right;max-width:48%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;font-weight:normal';
 heading.append(statusBadge);
 status.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
 function updateStatusBadge(){
  const full=status.textContent;
  const failed=/fail|error|cancel|timeout/i.test(full),working=/captur|measur|wait/i.test(full)&&!failed&&!/ready/i.test(full);
  const short=failed?'Error':/copied/i.test(full)?'Copied!':/export requested/i.test(full)?'Exported':working?(/captur/i.test(full)?'Capturing…':'Measuring…'):/^Ready/i.test(full)?'Ready':full;
  statusBadge.textContent='– '+short;statusBadge.title=full;statusBadge.style.color=failed?'#e58b8b':working?'#e2bd79':'#8cbda2';
 }
 new MutationObserver(updateStatusBadge).observe(status,{childList:true,characterData:true,subtree:true});updateStatusBadge();

}

function attach({canvas,experiment,getScene,root=document.body,renderer='Canvas 2D'}){
 let panel=null,open=false,job=null,samples=[],context=null,summary='Not measured',latest=null,url=null;
 const logs=[];let logView=null;
 function record(level,args){logs.push(new Date().toISOString()+' ['+level+'] '+args.map(v=>String(v)).join(' ').slice(0,2000));if(logs.length>50)logs.shift();if(logView)logView.textContent=logs.join('\n');}
 for(const level of ['warn','error']){const original=console[level];console[level]=function(...args){original.apply(console,args);record(level.toUpperCase(),args);};}
 window.addEventListener('error',e=>record('ERROR',[e.message]));
 window.addEventListener('unhandledrejection',e=>record('ERROR',[e.reason]));
 record('INFO',[renderer+' DevKit attached']);
 const device=()=>({renderer,browser:navigator.userAgent,dpr:devicePixelRatio,viewport:[canvas.clientWidth,canvas.clientHeight],resolution:[canvas.width,canvas.height]});
 const report=()=>({schema:1,experiment,exportedAt:new Date().toISOString(),scene:getScene(),device:device(),pacing:{summary,context,samples},logs:[...logs]});
 let status,buttons=[],graph,perfOut,inspector,deviceView,copyImage,saveLink,lastCapture;
 function say(s){if(status)status.textContent=s;}
 function lock(b){buttons.forEach(el=>el.disabled=b);}
 function cancel(){if(!job)return;const j=job;job=null;if(j.reject)j.reject(new Error('Capture cancelled'));lock(false);say('Cancelled');}
 function download(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;root.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),10000);}
 function startCapture(count,interval){
  if(job)return;lock(true);say('Capturing…');
  const j=job={type:'capture',count,interval,frames:[],start:null,next:0,encoding:false};
  if(navigator.clipboard?.write&&window.ClipboardItem){
   const pending=new Promise((resolve,reject)=>{j.resolve=resolve;j.reject=reject;});
   pending.catch(()=>{});
   try{j.copy=Promise.resolve(navigator.clipboard.write([new ClipboardItem({'image/png':pending})])).then(()=>true,()=>false);}catch(e){j.copy=Promise.resolve(false);}
  }
 }
 function finishCapture(j){
  const tile=j.frames[0],sheet=document.createElement('canvas'),cols=j.count===1?1:2,rows=Math.ceil(j.count/cols),footer=j.count===1?0:30;
  sheet.width=tile.width*cols;sheet.height=(tile.height+footer)*rows;const c=sheet.getContext('2d');
  c.fillStyle='#10151e';c.fillRect(0,0,sheet.width,sheet.height);c.fillStyle='#d8e5ef';c.font='12px monospace';
  j.frames.forEach((f,i)=>{const x=i%cols*tile.width,y=Math.floor(i/cols)*(tile.height+footer);c.drawImage(f,x,y,tile.width,tile.height);if(footer)c.fillText('Frame '+(i+1)+' | '+f.stamp+'s | '+f.source,x+6,y+tile.height+19);});
  sheet.toBlob(async blob=>{if(job!==j)return;if(!blob){cancel();say('Capture failed');return;}latest=blob;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);saveLink.href=url;lastCapture.hidden=false;copyImage.disabled=false;if(j.resolve)j.resolve(blob);const copied=j.copy?await j.copy:false;if(job!==j)return;job=null;lock(false);say(copied?'Image copied!':'Ready — PNG saved in panel');},'image/png');
 }
 function frame(now){
  if(!job)return;const j=job;
  if(j.type==='pacing'){
   if(j.start===null){j.start=j.last=now;return;}
   j.samples.push({t:now-j.start,ms:now-j.last});j.last=now;
   if(now-j.start>=5000){samples=j.samples;const sorted=samples.map(v=>v.ms).sort((a,b)=>a-b),avg=sorted.reduce((a,b)=>a+b,0)/sorted.length,p=q=>sorted[Math.ceil(q*sorted.length)-1].toFixed(2);
    summary='FPS '+(1000/avg).toFixed(1)+' | avg '+avg.toFixed(2)+' ms | max '+sorted.at(-1).toFixed(2)+' ms | p95 '+p(.95)+' | p99 '+p(.99)+' | >25 ms: '+sorted.filter(v=>v>25).length;
    job=null;lock(false);perfOut.textContent=summary;plot(samples,graph);say('Ready');}
  }else if(!j.encoding){
   if(j.start===null)j.start=now;if(now-j.start<j.next)return;
   const f=document.createElement('canvas'),ratio=j.count===1?1:Math.min(1,640/canvas.width);f.width=Math.max(1,Math.round(canvas.width*ratio));f.height=Math.max(1,Math.round(canvas.height*ratio));f.getContext('2d').drawImage(canvas,0,0,f.width,f.height);f.stamp=((now-j.start)/1000).toFixed(2);f.source=canvas.width+'x'+canvas.height;j.frames.push(f);j.next=now-j.start+j.interval;
   if(j.frames.length===j.count){j.encoding=true;finishCapture(j);}
  }
 }
 function init(){
  panel=document.createElement('div');panel.style.cssText='position:fixed;right:12px;top:12px;z-index:1000;background:#10151e;color:#d8e5ef;border:1px solid #526477;padding:12px;border-radius:8px;font:12px monospace;display:grid;gap:8px;width:306px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;grid-template-columns:minmax(0,1fr)';
  panel.innerHTML='<div style="display:flex;justify-content:space-between;gap:6px"><strong>DEVELOPER MODE</strong><span style="font-size:11px">Ctrl+Shift+L</span></div><button>Screenshot &amp; Copy</button><label>Interval <select><option value="100">Short · 0.1s</option><option value="500" selected>Normal · 0.5s</option><option value="2000">Long · 2s</option></select></label><button>Sequence &amp; Copy (6 frames)</button><div data-last-capture hidden><div style="color:#a3b9ce;margin:4px 0">Last Capture</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button disabled>Copy Again</button><a style="color:#9de0ff;border:1px solid #526477;padding:8px 4px;text-align:center;text-decoration:none;align-content:center" download="capture.png">Save PNG</a></div></div><button>Performance (5s)</button><span data-perf>Not measured</span><canvas data-graph width="280" height="100" style="width:100%;height:100px"></canvas><button>Copy Diagnostics</button><button>Export Diagnostics JSON</button><span role="status">Ready</span>';
  root.append(panel);const [single,sequence,copy,perf,diag,exportBtn]=panel.querySelectorAll('button');copyImage=copy;saveLink=panel.querySelector('a');lastCapture=panel.querySelector('[data-last-capture]');const interval=panel.querySelector('select');status=panel.querySelector('[role=status]');perfOut=panel.querySelector('[data-perf]');graph=panel.querySelector('[data-graph]');buttons=[single,sequence,perf,interval,diag,exportBtn];
  group(panel,'Capture',[single,interval.closest('label'),sequence,lastCapture],true);group(panel,'Performance',[perf,perfOut,graph]);plot([],graph);
  inspector=section(panel,'Scene Inspector');deviceView=section(panel,'Device Info');const monitor=section(panel,'Console Monitor');logView=monitor.pre;logView.textContent=logs.join('\n');const diagnostics=group(panel,'Diagnostics',[diag,exportBtn,inspector.el,deviceView.el,monitor.el]);bindStatus(diagnostics,status);
  inspector.el.addEventListener('toggle',()=>{if(inspector.el.open)inspector.pre.textContent=JSON.stringify(getScene(),null,2);});deviceView.el.addEventListener('toggle',()=>{if(deviceView.el.open)deviceView.pre.textContent=JSON.stringify(device(),null,2);});
  single.onclick=()=>startCapture(1,0);sequence.onclick=()=>startCapture(6,Number(interval.value));copy.onclick=async()=>{try{await navigator.clipboard.write([new ClipboardItem({'image/png':latest})]);say('Image copied!');}catch(e){say('Copy failed — use Save PNG');}};
  perf.onclick=()=>{if(job)return;samples=[];context={startedAt:new Date().toISOString(),scene:getScene(),resolution:[canvas.width,canvas.height]};summary='Measuring';job={type:'pacing',start:null,last:null,samples:[]};lock(true);say('Measuring…');};
  diag.onclick=async()=>{try{const r=report();delete r.pacing.samples;await navigator.clipboard.writeText(JSON.stringify(r,null,2));say('Diagnostics copied!');}catch(e){say('Copy failed');}};
  exportBtn.onclick=()=>{download(new Blob([JSON.stringify(report(),null,2)],{type:'application/json'}),experiment+'-diagnostics-'+Date.now()+'.json');say('JSON export requested');};
 }
 function toggle(){open=!open;if(open&&!panel)init();panel.style.display=open?'grid':'none';}
 document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.shiftKey&&!e.altKey&&!e.metaKey&&e.code==='KeyL'&&!e.repeat){e.preventDefault();toggle();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();});window.addEventListener('pagehide',()=>{cancel();if(url)URL.revokeObjectURL(url);},{once:true});
 if(new URLSearchParams(location.search).get('debug')==='1')toggle();
 return {frame};
}

global.InstantLabDevKit=Object.freeze({section,plot,group,bindStatus,attach});
})(window);
