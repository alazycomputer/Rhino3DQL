// SPDX-License-Identifier: GPL-3.0-or-later
import { t } from './language.js';
import { demo } from './demo.js';

const $ = id => document.getElementById(id);
const maxPixels = 16 * 1024 * 1024;
const chunkChars = 256 * 1024;

function pngData(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (!blob) { reject(new Error('PNG encoding failed')); return; }
      const reader = new FileReader();
      reader.onerror = () => reject(reader.error);
      reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1));
      reader.readAsDataURL(blob);
    }, 'image/png');
  });
}

export function wireSnippetExport(renderer, viewport, state, renderScene) {
  const host = window.chrome?.webview;
  if (!host && !demo) return;
  const dialog = $('snippetDialog'), format = $('snippetFormat'), scale = $('snippetScale');
  const save = $('saveSnippet'), status = $('snippetStatus');
  if (demo) format.querySelector('[value=tiff]').remove();
  const gl = renderer.getContext();
  const maxSide = Math.min(8192, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE), renderer.capabilities.maxTextureSize);
  let pending = null;

  function dimensions(multiplier) {
    const ratio = renderer.getPixelRatio() * multiplier;
    return [Math.floor(viewport.clientWidth * ratio), Math.floor(viewport.clientHeight * ratio)];
  }
  function updateOptions() {
    for (const option of scale.options) {
      const [w,h] = dimensions(Number(option.value));
      option.textContent = option.value + '×  ·  ' + w + ' × ' + h + ' px';
      option.disabled = w < 1 || h < 1 || w > maxSide || h > maxSide || w*h > maxPixels;
    }
    if (scale.selectedOptions[0]?.disabled) {
      const available = Array.from(scale.options).filter(o => !o.disabled);
      scale.value = available.at(-1)?.value || '';
    }
    $('jpegSettings').hidden = format.value !== 'jpg';
    $('jpegValue').value = $('jpegQuality').value + '%';
    save.disabled = !!pending || !scale.value || !state.loaded;
    if (!scale.value) status.textContent = t('snippetTooLarge');
  }
  function capture(multiplier) {
    const [w,h] = dimensions(multiplier);
    const ratio = renderer.getPixelRatio();
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d', {alpha:false});
    const style = getComputedStyle(viewport);
    const gradient = ctx.createLinearGradient(0,0,0,h);
    gradient.addColorStop(0,style.getPropertyValue('--viewport-top').trim());
    gradient.addColorStop(1,style.getPropertyValue('--viewport-base').trim());
    ctx.fillStyle = style.backgroundImage === 'none' ? style.backgroundColor : gradient;
    ctx.fillRect(0,0,w,h);
    try {
      if (multiplier !== 1) renderer.setPixelRatio(ratio * multiplier);
      if (gl.drawingBufferWidth !== w || gl.drawingBufferHeight !== h || gl.isContextLost())
        throw new Error(t('snippetTooLarge'));
      renderScene();
      ctx.drawImage(renderer.domElement,0,0);
    } finally {
      if (multiplier !== 1) renderer.setPixelRatio(ratio);
      renderScene();
    }
    return canvas;
  }

  // The host pulls bounded chunks. Large captures never become a single WebMessage.
  window.__readSnippetChunk = (id, offset) => pending?.id === id
    ? pending.data.slice(offset, offset + chunkChars) : null;
  function finish(message) {
    pending = null;
    status.textContent = message;
    format.disabled = scale.disabled = $('jpegQuality').disabled = false;
    updateOptions();
  }
  host?.addEventListener('message', e => {
    if (e.data?.type === 'snippetResult' && pending && e.data.id === pending.id)
      finish(e.data.error ? t('snippetFailed', e.data.error) : t('snippetSuccess', e.data.filename));
  });
  $('openSnippet').onclick = () => {
    if (!state.loaded || dialog.open) return;
    $('snippetDestination').textContent = demo ? demo.destination : t('snippetDestination', state.filename);
    if (!pending) status.textContent = '';
    updateOptions(); dialog.showModal();
  };
  $('closeSnippet').onclick = () => dialog.close();
  format.onchange = scale.onchange = updateOptions;
  $('jpegQuality').oninput = updateOptions;
  const observer = new ResizeObserver(() => { if (dialog.open && !pending) updateOptions(); });
  observer.observe(viewport);
  window.addEventListener('beforeunload', () => observer.disconnect(), {once:true});
  $('snippetForm').onsubmit = async event => {
    event.preventDefault();
    updateOptions();
    if (save.disabled) return;
    const id = crypto.randomUUID();
    pending = {id, data:''};
    save.disabled = format.disabled = scale.disabled = $('jpegQuality').disabled = true;
    status.textContent = t('snippetBusy');
    try {
      const canvas = capture(Number(scale.value));
      try {
        if (demo) {
          await demo.download(canvas, format.value, $('jpegQuality').valueAsNumber);
          finish('');
          dialog.close();
          return;
        }
        pending.data = await pngData(canvas);
      }
      finally { canvas.width = canvas.height = 1; }
      host.postMessage({type:'saveSnippet', id, format:format.value, quality:$('jpegQuality').valueAsNumber,
        chars:pending.data.length});
    } catch (error) { finish(t('snippetFailed', error.message)); }
  };
}
