const editor = document.createElement('dialog');
editor.setAttribute('aria-label','Dish editor');
editor.innerHTML = '<div class="editor-bar"><strong>Menu studio</strong><button type="button">Close ×</button></div><iframe title="Dish details"></iframe>';
document.body.append(editor);
const frame = editor.querySelector('iframe');
editor.querySelector('button').onclick = () => editor.close();
editor.onclose = () => frame.removeAttribute('src');
window.openProduct = (category,id) => {
  frame.src = '/editor.html#' + encodeURIComponent(category) + '/' + encodeURIComponent(id);
  editor.showModal();
};
window.addEventListener('message', event => {
  if(event.origin !== location.origin || event.source !== frame.contentWindow || event.data?.type !== 'menu-saved') return;
  editor.close();
  window.dispatchEvent(new Event('menu-saved'));
  const status = document.createElement('div');
  status.setAttribute('role','status');
  status.className = 'saved-message';
  status.textContent = 'Menu updated';
  document.body.append(status);
  setTimeout(() => status.remove(), 2600);
});
const route = location.hash.slice(1).split('/');
if(route.length === 2 && /^(new|\d+)$/.test(route[1])) {
  history.replaceState(null,'','#'+route[0]);
  window.openProduct(route[0],route[1]);
}
