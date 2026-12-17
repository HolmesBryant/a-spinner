# A-Spinner

`<a-spinner>` is a customizable, standalone Custom Element for adding loading spinners to a page. It provides **7 built-in spinner styles**, **modal and non-modal display modes**, **slotted custom icon support**, and **CSS custom property theming** .

Demo: [https://holmesbryant.github.io/a-spinner/](https://holmesbryant.github.io/a-spinner/)

---

## Why Use A-Spinner?

- **Zero Dependencies:** Pure native JavaScript (`HTMLElement`) and Constructable Stylesheets—no frameworks or external icon libraries needed.
- **7 Built-In Animations:** Choose from `ring`, `spin`, `dual-ring`, `pulse`, `dots`, `bars`, or `warp` out of the box.
- **Native `<dialog>` Modal & Inline Support:**
  - In **non-modal mode** (default), it renders cleanly inline inside its container.
  - In **modal mode** (`modal`), it automatically promotes to the browser's top layer via `showModal()` with a configurable backdrop, `Esc`-key dismissal, and a built-in close button.
- **Slotted Icons & Content:** Drop in any emoji, SVG, image, or text as a child element and `<a-spinner>` automatically detects and centers it.
- **Easy Theming:** Configure size, speed, colors, border width, border style, backdrop, and fade timing using CSS custom properties or `::part()` selectors.
- **Accessible by Default:** Includes `role="status"`, `aria-live="polite"`, labeled `<dialog>` and close button controls, keyboard focus styles, and automatic `prefers-reduced-motion` support.
- **Smooth Transitions:** Uses modern CSS `@starting-style` and `allow-discrete` transitions for smooth fade-in and fade-out animations.

---

## Installation & Setup

```html
<script type="module" src="a-spinner.min.js"></script>
```

Or import the class directly in JavaScript:

```javascript
import ASpinner from './a-spinner.js';
```

Importing `a-spinner.js` automatically registers the `<a-spinner>` custom element if it has not already been defined.

---

## Examples

### Basic Inline Spinner

Add the `active` attribute to display the spinner. By default, `type` is `"ring"`.

```html
<a-spinner active></a-spinner>
```

### Modal Loading Overlay

Add the `modal` attribute to display the spinner in the top layer over a dimmed backdrop with a close button (`×`) in the top-right corner.

```html
<a-spinner active modal type="dual-ring"></a-spinner>
```

### Choosing a Spinner Type

Set the `type` attribute to any of the 7 built-in styles: `ring`, `spin`, `dual-ring`, `pulse`, `dots`, `bars`, or `warp`.

```html
<a-spinner active type="ring"></a-spinner>
<a-spinner active type="spin"></a-spinner>
<a-spinner active type="dual-ring"></a-spinner>
<a-spinner active type="pulse"></a-spinner>
<a-spinner active type="dots"></a-spinner>
<a-spinner active type="bars"></a-spinner>
<a-spinner active type="warp"></a-spinner>
```

### Using a Slotted Custom Icon

Place any element, SVG, or text inside `<a-spinner>` to display it at the center of the spinner.

```html
<a-spinner active type="ring">
  <span>⏳</span>
</a-spinner>

<a-spinner active type="spin">
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8Z" />
  </svg>
</a-spinner>
```

### Styling with CSS Custom Properties & `::part()`

Customize appearance using CSS variables on `<a-spinner>` (or a parent selector) and style internal elements with `::part()`.

> **Note:** `--size` and `--border-width` expect **unitless numbers** (representing pixel values).

```html
<style>
  a-spinner.brand {
    --accent-color: #ff5722;
    --backdrop: rgba(15, 23, 42, 0.75);
    --size: 80;
    --border-width: 6;
    --border-style: solid;
    --speed: 0.8s;
    --fade-speed: 0.3s;
  }

  a-spinner.brand::part(close-button) {
    color: white;
    font-size: 32px;
  }
</style>

<a-spinner class="brand" active modal type="warp"></a-spinner>
```

### Controlling via JavaScript (Async Example)

Toggle `active`, `modal`, and `type` programmatically during asynchronous tasks such as API requests:

```html
<button id="load-btn">Fetch Data</button>
<a-spinner id="spinner" modal type="bars"></a-spinner>

<script type="module">
  import './a-spinner.min.js';

  const button = document.getElementById('load-btn');
  const spinner = document.getElementById('spinner');

  button.addEventListener('click', async () => {
    spinner.active = true;

    try {
      const response = await fetch('/api/data');
      const data = await response.json();
      console.log(data);
    } finally {
      spinner.active = false;
    }
  });
</script>
```

---

## API Reference

### Attributes & Properties

| Attribute / Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `active` | `boolean` | `false` | Controls whether the spinner is open and animating. Syncs automatically if the user closes a modal spinner via the close button or `Esc` key. |
| `modal` | `boolean` | `false` | Opens the spinner as a top-layer modal dialog with a backdrop and close button. Can be toggled dynamically while active. |
| `type` | `string` | `'ring'` | Spinner animation style: `'spin'`, `'ring'`, `'dual-ring'`, `'pulse'`, `'dots'`, `'bars'`, or `'warp'`. Removing the `type` attribute falls back to `'ring'`. |

### Static Properties

- `ASpinner.types` — Array of supported spinner types:
  `['spin', 'ring', 'dual-ring', 'pulse', 'dots', 'bars', 'warp']`
- `ASpinner.observedAttributes` — `['active', 'modal', 'type']`

### CSS Custom Properties

| Custom Property | Default | Description |
| :--- | :--- | :--- |
| `--accent-color` | `dodgerblue` | Color of the spinner and close button hover/focus states. |
| `--backdrop` | `rgba(0, 0, 0, 0.8)` | Backdrop color behind the spinner when `modal` is enabled. |
| `--size` | `50` | **Unitless** number converted to `px` for spinner width, height, and icon sizing. |
| `--border-width` | `4` | **Unitless** number converted to `px` for border-based spinners. |
| `--border-style` | `solid` | CSS border style (`solid`, `dashed`, `dotted`, etc.). |
| `--speed` | `1s` | Duration of one animation cycle. |
| `--fade-speed` | `.5s` | Duration of dialog and backdrop fade transitions. |

### CSS Shadow Parts (`::part()`)

| Part Name | Element | Notes |
| :--- | :--- | :--- |
| `dialog` | `<dialog>` | Also receives the `open` part when `active` is set. |
| `close-button` | `<button>` | Also receives `modal` when `modal` is set, and `open` when `active` is set. |
| `spinner` | `<div>` | The spinner container (`role="status"`). |

---

## Accessibility & Reduced Motion

- The internal `<dialog>` has `aria-label="Loading"`.
- The spinner container includes `role="status"` and `aria-live="polite"`.
- Decorative animation nodes (`#fx`) are marked `aria-hidden="true"`.
- The close button uses `aria-label="Close"` and a visible `:focus-visible` outline.
- When `prefers-reduced-motion: reduce` is active in the user's OS/browser settings, animation durations automatically slow down to `4` `--speed`.

---

## Browser Requirements

A-Spinner uses modern Web Platform features:
- **Native `<dialog>`** with `@starting-style` and `allow-discrete` transitions
- **CSS `color-mix()`**

Supported in modern Chromium-based browsers (Chrome/Edge 123+), Safari 17.5+, and Firefox.

---

## License

Licensed under **GPL-3.0**.
Author: [Holmes Bryant](https://github.com/HolmesBryant)

---

## Change Log

- v1.0 Initial Commit
