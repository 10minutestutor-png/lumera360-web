 // In-page confirmation: native window.confirm() can eject iPad Safari fullscreen.
 window.LumeraConfirmClearInk=(onClear)=>{
  if(document.getElementById('lumeraInkConfirm'))return;
  const prior=document.activeElement;
  const overlay=document.createElement('div');overlay.id='lumeraInkConfirm';
  overlay.innerHTML='<section role="alertdialog" aria-modal="true" aria-labelledby="lumInkTitle" aria-describedby="lumInkDesc"><h2 id="lumInkTitle">Clear handwriting?</h2><p id="lumInkDesc">Remove all permanent ink from this board. Other lesson boards will not be affected.</p><div class="lum-ink-actions"><button type="button" data-ink-cancel>Cancel</button><button type="button" data-ink-clear>Clear Ink</button></div></section>';
  const cancel=overlay.querySelector('[data-ink-cancel]'),yes=overlay.querySelector('[data-ink-clear]');
  const host=document.fullscreenElement||document.webkitFullscreenElement||document.body;
  const keys=e=>{e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();close(false)}else if(e.key==='Tab'){e.preventDefault();(document.activeElement===cancel?yes:cancel).focus()} };
  function close(accepted){window.removeEventListener('keydown',keys,true);overlay.remove();if(prior?.isConnected)try{prior.focus({preventScroll:true})}catch{}if(accepted)onClear();}
  cancel.addEventListener('click',()=>close(false));yes.addEventListener('click',()=>close(true));
  overlay.addEventListener('click',e=>{if(e.target===overlay)close(false)});
  host.append(overlay);window.addEventListener('keydown',keys,true);cancel.focus({preventScroll:true});
 };
