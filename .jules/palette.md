## 2025-05-14 - Keyboard Accessibility for Icon-only Buttons
**Learning:** In Electron apps using vanilla HTML/CSS, interactive elements like window controls and custom buttons are often implemented as `div` elements for styling ease, but this makes them inaccessible to keyboard users and screen readers.
**Action:** Always use semantic `<button>` elements or at least `role="button"` with `tabindex="0"` and `aria-label` for all interactive icon-only elements.
