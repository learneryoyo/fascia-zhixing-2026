/* components/dialogs —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { icon } = __M["icons"];
  const { attr, esc } = __M["ui"];

/**
 * Modal dialogs: side sheet and confirmation.
 *
 * Both follow the same contract — they render into `document.body`, lock body
 * scroll, trap Tab, close on Escape and backdrop press, and restore focus to
 * whatever opened them.
 */

/**
 * Shared open/close plumbing.
 * @param {HTMLElement} backdrop
 * @param {HTMLElement} panel
 * @param {() => void} onClose
 */
function trapFocus(backdrop, panel, onClose) {
  const previousFocus = document.activeElement;
  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const onKey = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = panel.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onBackdropDown = (event) => {
    if (event.target === backdrop) close();
  };

  function close() {
    document.removeEventListener("keydown", onKey);
    backdrop.removeEventListener("mousedown", onBackdropDown);
    document.body.style.overflow = previousOverflow;
    backdrop.remove();
    previousFocus?.focus?.();
    onClose?.();
  }

  document.addEventListener("keydown", onKey);
  backdrop.addEventListener("mousedown", onBackdropDown);
  return close;
}

/**
 * Side sheet (drawer) from the right.
 * @param {object} options
 * @param {string} options.title
 * @param {string} [options.description]
 * @param {string} options.body    HTML for the scrollable area
 * @param {string} [options.footer] HTML for the sticky footer
 * @param {() => void} [options.onClose]
 * @returns {{close:() => void}}
 */
function openSideSheet({ title, description, body = "", footer = "", onClose } = {}) {
  const backdrop = document.createElement("div");
  backdrop.className = "sheet-backdrop";
  backdrop.innerHTML = `
    <div class="side-sheet" role="dialog" aria-modal="true"
         aria-labelledby="sheet-title" ${description ? 'aria-describedby="sheet-desc"' : ""}>
      <div class="side-sheet__head">
        <div>
          <h2 id="sheet-title">${esc(title)}</h2>
          ${description ? `<p id="sheet-desc">${esc(description)}</p>` : ""}
        </div>
        <button type="button" class="icon-btn" data-sheet-close aria-label="关闭面板">${icon("X", 18)}</button>
      </div>
      <div class="side-sheet__body">${body}</div>
      ${footer ? `<div class="side-sheet__foot">${footer}</div>` : ""}
    </div>`;

  document.body.appendChild(backdrop);
  const panel = backdrop.querySelector(".side-sheet");
  const close = trapFocus(backdrop, panel, onClose);
  backdrop.querySelector("[data-sheet-close]").addEventListener("click", () => close());
  window.setTimeout(() => backdrop.querySelector("[data-sheet-close]")?.focus(), 20);

  return { close };
}

/**
 * Confirmation dialog.
 * @param {object} options
 * @param {string} options.title
 * @param {string} options.description
 * @param {string} options.confirmLabel
 * @param {string} [options.cancelLabel]
 * @param {boolean} [options.danger]
 * @param {() => void} options.onConfirm
 * @param {() => void} [options.onCancel]
 */
function openConfirmDialog({
  title,
  description,
  confirmLabel,
  cancelLabel = "取消",
  danger = false,
  onConfirm,
  onCancel,
} = {}) {
  const backdrop = document.createElement("div");
  backdrop.className = "dialog-backdrop";
  backdrop.innerHTML = `
    <div class="dialog" role="alertdialog" aria-modal="true"
         aria-labelledby="confirm-title" aria-describedby="confirm-desc">
      <button type="button" class="dialog__close icon-btn" data-confirm-cancel aria-label="关闭对话框">
        ${icon("X", 18)}
      </button>
      <div class="dialog__icon${danger ? " is-danger" : ""}" aria-hidden="true">${icon("AlertTriangle", 20)}</div>
      <h2 id="confirm-title">${esc(title)}</h2>
      <p id="confirm-desc">${esc(description)}</p>
      <div class="dialog__actions">
        <button type="button" class="btn btn--secondary" data-confirm-cancel>${esc(cancelLabel)}</button>
        <button type="button" class="btn ${danger ? "btn--danger" : "btn--primary"}" data-confirm-ok>
          ${esc(confirmLabel)}
        </button>
      </div>
    </div>`;

  document.body.appendChild(backdrop);
  const panel = backdrop.querySelector(".dialog");
  const close = trapFocus(backdrop, panel, onCancel);

  backdrop.querySelectorAll("[data-confirm-cancel]").forEach((button) => {
    button.addEventListener("click", () => close());
  });

  backdrop.querySelector("[data-confirm-ok]").addEventListener("click", () => {
    close();
    onConfirm?.();
  });

  window.setTimeout(() => backdrop.querySelector("[data-confirm-ok]")?.focus(), 30);
  return { close };
}

  __M["components/dialogs"] = { openSideSheet, openConfirmDialog };
})();
