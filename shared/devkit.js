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
global.InstantLabDevKit=Object.freeze({section,plot,group,bindStatus});
})(window);
