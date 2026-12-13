const viewer = document.querySelector('dialog');
const enlarged = viewer.querySelector('img');
const original = document.querySelector('#original');
let opener;

for (const preview of document.querySelectorAll('.preview')) {
  preview.addEventListener('click', event => {
    if (!viewer.showModal || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    opener = preview;
    enlarged.src = original.href = preview.href;
    enlarged.alt = preview.querySelector('img').alt;
    viewer.showModal();
  });
}

viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => opener.focus({ preventScroll: true }));

const control = document.querySelector('#copy-control');
for (const link of document.querySelectorAll('.resource a')) {
  const button = control.content.querySelector('button').cloneNode(true);
  const label = button.querySelector('span');
  button.setAttribute('aria-label', 'Copy link to ' + link.closest('section').querySelector('h2').textContent);
  link.after(button);

  let reset;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(link.href);
      label.textContent = 'Copied!';
      clearTimeout(reset);
      reset = setTimeout(() => { label.textContent = 'Copy link'; }, 1800);
    } catch {
      // If clipboard access is blocked, select the URL for manual copying.
      const field = document.createElement('input');
      field.readOnly = true;
      field.value = link.href;
      field.setAttribute('aria-label', 'Link to copy');
      field.addEventListener('blur', () => field.remove());
      button.after(field);
      field.focus();
      field.select();
    }
  });
}
