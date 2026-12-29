// Tactile Mobile Math Keypad — so Soriya never fights his phone keyboard for x² or −

export function renderMathKeypad(mode = 'poly') {
  const keys = mode === 'poly'
    ? [
        { k: '7', cls: '' }, { k: '8', cls: '' }, { k: '9', cls: '' }, { k: 'x²', cls: 'key-accent' }, { k: '⌫', cls: 'key-del', act: 'back' },
        { k: '4', cls: '' }, { k: '5', cls: '' }, { k: '6', cls: '' }, { k: 'x', cls: 'key-cyan' }, { k: 'C', cls: 'key-del', act: 'clear' },
        { k: '1', cls: '' }, { k: '2', cls: '' }, { k: '3', cls: '' }, { k: '+', cls: 'key-op' }, { k: '-', cls: 'key-op' },
        { k: '0', cls: 'key-wide' }, { k: '(', cls: '' }, { k: ')', cls: '' }, { k: 'Valider', cls: 'key-submit', act: 'submit' }
      ]
    : [
        { k: '7', cls: '' }, { k: '8', cls: '' }, { k: '9', cls: '' }, { k: '/', cls: 'key-op' }, { k: '⌫', cls: 'key-del', act: 'back' },
        { k: '4', cls: '' }, { k: '5', cls: '' }, { k: '6', cls: '' }, { k: '-', cls: 'key-op' }, { k: 'C', cls: 'key-del', act: 'clear' },
        { k: '1', cls: '' }, { k: '2', cls: '' }, { k: '3', cls: '' }, { k: ',', cls: '' }, { k: '0', cls: '' },
        { k: 'Valider', cls: 'key-submit key-full', act: 'submit' }
      ];

  return `
    <div class="math-keypad ${mode === 'poly' ? 'keypad-poly' : 'keypad-num'}" role="group" aria-label="Clavier mathématique">
      ${keys.map((item) => `
        <button type="button" class="kp-btn ${item.cls}" data-key="${item.k}" data-act="${item.act || 'insert'}">
          ${item.k}
        </button>
      `).join('')}
    </div>
  `;
}

export function bindMathKeypad(container, getTargetInput, onSubmit) {
  container.querySelectorAll('.kp-btn').forEach((btn) => {
    // Prevent button press from stealing focus / resetting selectionStart to 0
    btn.addEventListener('mousedown', (e) => e.preventDefault());

    btn.addEventListener('click', () => {
      const input = getTargetInput();
      if (!input) return;
      const act = btn.dataset.act;
      const key = btn.dataset.key;

      if (act === 'submit') {
        onSubmit();
        return;
      }
      if (act === 'clear') {
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        try {
          input.focus({ preventScroll: true });
          input.setSelectionRange(0, 0);
        } catch {}
        return;
      }

      const isFocused = document.activeElement === input;
      const len = input.value.length;
      const start = isFocused && typeof input.selectionStart === 'number' ? input.selectionStart : len;
      const end = isFocused && typeof input.selectionEnd === 'number' ? input.selectionEnd : len;

      if (act === 'back') {
        if (start !== end) {
          input.value = input.value.slice(0, start) + input.value.slice(end);
          setCursor(input, start);
        } else if (start > 0) {
          input.value = input.value.slice(0, start - 1) + input.value.slice(start);
          setCursor(input, start - 1);
        }
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }

      // Insert text at cursor (or end if not focused)
      let toInsert = key;
      if (key === '+' || key === '-') {
        toInsert = start === 0 ? key : ` ${key} `;
      }
      input.value = input.value.slice(0, start) + toInsert + input.value.slice(end);
      setCursor(input, start + toInsert.length);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
}

function setCursor(input, pos) {
  try {
    input.focus({ preventScroll: true });
    input.setSelectionRange(pos, pos);
  } catch {}
}
