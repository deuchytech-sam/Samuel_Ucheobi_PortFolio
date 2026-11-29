// "Copy" buttons in the contact section.
function flash(button, message) {
  button.textContent = message;
  setTimeout(() => { button.textContent = 'Copy'; }, 1600);
}

// Fallback when copying is blocked: highlight the text instead.
function selectText(button) {
  const range = document.createRange();
  range.selectNodeContents(button.previousElementSibling);
  getSelection().removeAllRanges();
  getSelection().addRange(range);
  flash(button, 'Selected');
}

export function initClipboard() {
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!navigator.clipboard) return selectText(button);
      navigator.clipboard.writeText(button.dataset.copy)
        .then(() => flash(button, 'Copied'), () => selectText(button));
    });
  });
}
