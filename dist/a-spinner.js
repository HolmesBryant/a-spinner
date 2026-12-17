const sheet = new CSSStyleSheet();
          sheet.replaceSync("/* @file /src/a-spinner-shadow.css */:host {\t--backdrop: rgba(0, 0, 0, 0.8);\t--accent-color: dodgerblue;\t--border-style: solid;\t--border-width: 4;\t--size: 50;\t--speed: 1s;\t--fade-speed: .5s;\t--bdr-width: calc(var(--border-width) * 1px);\t--scale: calc(var(--size) * 1px);\t--font-size: calc(var(--scale));\tdisplay: inline-block;}#close {\tdisplay: none;\tbackground: transparent;\tborder: none;\tcolor: silver;\tcursor: pointer;\tfont-size: 45px;\tline-height: 1;\tpadding: 0.25em;\tposition: fixed;\ttop: 0;\tright: 0;\tz-index: 1;}:host([modal]) #close {\tdisplay: block;}#close:hover,#close:active,#close:focus-visible {\tcolor: var(--accent-color);}#close:focus-visible {\toutline: 2px solid var(--accent-color);\toutline-offset: 2px;}#spinner {\tborder-color: var(--accent-color);\tborder-radius: 50%;\tborder-style: var(--border-style);\tborder-width: var(--bdr-width);\tbox-sizing: border-box;\tdisplay: flex;\talign-items: center;\tjustify-content: center;\tfont-size: var(--font-size);\theight: var(--scale);\tposition: relative;\twidth: var(--scale);}#icon {\tdisplay: none;\talign-items: center;\tjustify-content: center;\tline-height: 1;\tposition: relative;\tz-index: 1;}#icon.has-icon {\tdisplay: inline-flex;}#fx {\tdisplay: none;\tinset: 0;\tpointer-events: none;\tposition: absolute;}#wrapper {\theight: var(--scale);\tposition: relative;\twidth: var(--scale);}dialog {\tbackground: transparent;\tborder: none;\tmargin: auto;\topacity: 0;\toutline: none;\toverflow: visible;\tpadding: 0;\ttransition: opacity var(--fade-speed) ease-out, overlay var(--fade-speed) ease-out allow-discrete, display var(--fade-speed) ease-out allow-discrete;}dialog::backdrop {\tbackground-color: rgb(0 0 0 / 0);\ttransition: background-color var(--fade-speed) ease-out, overlay var(--fade-speed) ease-out allow-discrete, display var(--fade-speed) ease-out allow-discrete;}dialog[open] { opacity: 1; }dialog[open]::backdrop { background-color: var(--backdrop); }@starting-style {\tdialog[open] { opacity: 0; }\tdialog[open]::backdrop { background-color: rgb(0 0 0 / 0); }}/**** Slotted Icon ****/:host([active][type]:not([type=\"spin\"])) #icon.has-icon {\tanimation: rotate var(--speed) linear infinite;}/**** Spin ****/:host([active][type=\"spin\"]) #spinner,:host([active]:not([type])) #spinner {\tanimation: rotate var(--speed) linear infinite;}/**** Ring ****/:host([type=\"ring\"]) #spinner {\tborder-color: transparent;}:host([type=\"ring\"]) #spinner::before {\tcontent: \"\";\tposition: absolute;\tinset: 0;\tbox-sizing: border-box;\tborder-radius: 50%;\tborder-style: var(--border-style);\tborder-width: max(var(--bdr-width), calc(var(--scale) * 0.08));\tborder-color: color-mix(in srgb, var(--accent-color) 20%, transparent);\tborder-top-color: var(--accent-color);}:host([active][type=\"ring\"]) #spinner::before {\tanimation: rotate var(--speed) linear infinite;}/**** Dual Ring ****/:host([type=\"dual-ring\"]) #spinner {\tborder-color: transparent;}:host([type=\"dual-ring\"]) #spinner::before,:host([type=\"dual-ring\"]) #spinner::after {\tcontent: \"\";\tposition: absolute;\tbox-sizing: border-box;\tborder-radius: 50%;\tborder-style: var(--border-style);\tborder-width: max(var(--bdr-width), calc(var(--scale) * 0.07));\tborder-color: transparent;}:host([type=\"dual-ring\"]) #spinner::before {\tinset: 0;\tborder-top-color: var(--accent-color);\tborder-bottom-color: var(--accent-color);}:host([type=\"dual-ring\"]) #spinner::after {\tinset: 18%;\tborder-left-color: var(--accent-color);\tborder-right-color: var(--accent-color);}:host([active][type=\"dual-ring\"]) #spinner::before {\tanimation: rotate var(--speed) linear infinite;}:host([active][type=\"dual-ring\"]) #spinner::after {\tanimation: rotate-reverse var(--speed) linear infinite;}/**** Pulse ****/:host([type=\"pulse\"]) #spinner {\tborder-color: transparent;}:host([type=\"pulse\"]) #spinner::before,:host([type=\"pulse\"]) #spinner::after {\tcontent: \"\";\tposition: absolute;\tinset: 0;\tbox-sizing: border-box;\tborder-radius: 50%;\tbackground-color: var(--accent-color);\topacity: 0;\ttransform: scale(0);}:host([active][type=\"pulse\"]) #spinner::before,:host([active][type=\"pulse\"]) #spinner::after {\tanimation: pulse var(--speed) cubic-bezier(0, 0.2, 0.8, 1) infinite;}:host([active][type=\"pulse\"]) #spinner::after {\tanimation-delay: calc(var(--speed) * -0.5);}/**** Dots ****/:host([type=\"dots\"]) #spinner {\tborder-color: transparent;}:host([type=\"dots\"]) #fx {\tdisplay: flex;\talign-items: center;\tjustify-content: center;\tgap: calc(var(--scale) * 0.12);}:host([type=\"dots\"]) .shape {\twidth: calc(var(--scale) * 0.22);\theight: calc(var(--scale) * 0.22);\tborder-radius: 50%;\tbackground-color: var(--accent-color);\ttransform: scale(0.3);\topacity: 0.35;}:host([type=\"dots\"]) .shape:nth-child(n+4) {\tdisplay: none;}:host([active][type=\"dots\"]) .shape {\tanimation: dot-bounce var(--speed) ease-in-out infinite both;}:host([active][type=\"dots\"]) .shape:nth-child(1) { animation-delay: calc(var(--speed) * -0.32); }:host([active][type=\"dots\"]) .shape:nth-child(2) { animation-delay: calc(var(--speed) * -0.16); }:host([active][type=\"dots\"]) .shape:nth-child(3) { animation-delay: 0s; }/**** Bars ****/:host([type=\"bars\"]) #spinner {\tborder-color: transparent;}:host([type=\"bars\"]) #fx {\tdisplay: flex;\talign-items: center;\tjustify-content: center;\tgap: calc(var(--scale) * 0.1);}:host([type=\"bars\"]) .shape {\twidth: calc(var(--scale) * 0.12);\theight: calc(var(--scale) * 0.7);\tborder-radius: calc(var(--scale) * 0.06);\tbackground-color: var(--accent-color);\ttransform: scaleY(0.35);\topacity: 0.45;}:host([type=\"bars\"]) .shape:nth-child(n+5) {\tdisplay: none;}:host([active][type=\"bars\"]) .shape {\tanimation: bar-wave var(--speed) ease-in-out infinite;}:host([active][type=\"bars\"]) .shape:nth-child(1) { animation-delay: calc(var(--speed) * -0.45); }:host([active][type=\"bars\"]) .shape:nth-child(2) { animation-delay: calc(var(--speed) * -0.30); }:host([active][type=\"bars\"]) .shape:nth-child(3) { animation-delay: calc(var(--speed) * -0.15); }:host([active][type=\"bars\"]) .shape:nth-child(4) { animation-delay: 0s; }/**** Warp ****/:host([type=\"warp\"]) #spinner {\tborder-color: transparent;}:host([type=\"warp\"]) #spinner::before {\tcontent: \"\";\tposition: absolute;\tinset: 0;\tborder-radius: 50%;\t-webkit-mask-image: radial-gradient(circle, transparent 10%, black 45%, black 75%, transparent 100%);\tmask-image: radial-gradient(circle, transparent 10%, black 45%, black 75%, transparent 100%);\topacity: 0.85;}:host([type=\"warp\"]) #spinner::after {\tcontent: \"\";\tposition: absolute;\tinset: 28%;\tborder-radius: 50%;\tbackground: radial-gradient( circle, color-mix(in srgb, var(--accent-color) 70%, white) 0%, color-mix(in srgb, var(--accent-color) 25%, transparent) 45%, transparent 70%\t);\topacity: 0.6;}:host([type=\"warp\"]) #fx {\tdisplay: block;\tborder-radius: 50%;\toverflow: hidden;}:host([type=\"warp\"]) .shape {\tposition: absolute;\tinset: 0;\tbox-sizing: border-box;\tborder-radius: 50%;\tborder-style: var(--border-style);\tborder-width: max(var(--bdr-width), calc(var(--scale) * 0.05));\tborder-color: color-mix(in srgb, var(--accent-color) 18%, transparent);\tborder-top-color: var(--accent-color);\tborder-left-color: color-mix(in srgb, var(--accent-color) 65%, transparent);\topacity: 0;\ttransform: scale(0.05);}:host([active][type=\"warp\"]) #spinner::before {\tanimation: rotate var(--speed) linear infinite;}:host([active][type=\"warp\"]) #spinner::after {\tanimation: warp-core calc(var(--speed) * 0.8) ease-in-out infinite alternate;}:host([active][type=\"warp\"]) .shape {\tanimation: warp-tunnel var(--speed) cubic-bezier(0.55, 0.05, 0.85, 0.35) infinite;}:host([active][type=\"warp\"]) .shape:nth-child(1) { animation-delay: 0s; }:host([active][type=\"warp\"]) .shape:nth-child(2) { animation-delay: calc(var(--speed) * -0.1667); }:host([active][type=\"warp\"]) .shape:nth-child(3) { animation-delay: calc(var(--speed) * -0.3333); }:host([active][type=\"warp\"]) .shape:nth-child(4) { animation-delay: calc(var(--speed) * -0.5); }:host([active][type=\"warp\"]) .shape:nth-child(5) { animation-delay: calc(var(--speed) * -0.6667); }:host([active][type=\"warp\"]) .shape:nth-child(6) { animation-delay: calc(var(--speed) * -0.8333); }/**** Reduced Motion & Keyframes ****/@media (prefers-reduced-motion: reduce) {\t:host([active][type]:not([type=\"spin\"])) #icon.has-icon,\t:host([active][type=\"spin\"]) #spinner,\t:host([active]:not([type])) #spinner,\t:host([active][type=\"ring\"]) #spinner::before,\t:host([active][type=\"dual-ring\"]) #spinner::before,\t:host([active][type=\"dual-ring\"]) #spinner::after,\t:host([active][type=\"pulse\"]) #spinner::before,\t:host([active][type=\"pulse\"]) #spinner::after,\t:host([active][type=\"dots\"]) .shape,\t:host([active][type=\"bars\"]) .shape,\t:host([active][type=\"warp\"]) #spinner::before,\t:host([active][type=\"warp\"]) #spinner::after,\t:host([active][type=\"warp\"]) .shape { animation-duration: calc(var(--speed) * 4);\t}}@keyframes rotate {\tfrom { transform: rotate(0deg); }\tto { transform: rotate(360deg); }}@keyframes rotate-reverse {\tfrom { transform: rotate(360deg); }\tto { transform: rotate(0deg); }}@keyframes pulse {\t0% { transform: scale(0); opacity: 0.9;\t}\t100% { transform: scale(1); opacity: 0;\t}}@keyframes dot-bounce {\t0%, 80%, 100% { transform: scale(0.3); opacity: 0.35;\t}\t40% { transform: scale(1); opacity: 1;\t}}@keyframes bar-wave {\t0%, 100% { transform: scaleY(0.35); opacity: 0.45;\t}\t50% { transform: scaleY(1); opacity: 1;\t}}@keyframes warp-core {\tfrom { transform: scale(0.8); opacity: 0.45;\t}\tto { transform: scale(1.15); opacity: 0.85;\t}}@keyframes warp-tunnel {\t0% { transform: rotate(0deg) scale(0.05); opacity: 0;\t}\t20% { opacity: 0.85;\t}\t75% { opacity: 1;\t}\t100% { transform: rotate(240deg) scale(1.25); opacity: 0;\t}}");

/**
 * A custom element that renders a variety of configurable spinners
 * @file /src/a-spinner.js
 * @author Holmes Bryant <https://github.com/HolmesBryant>
 * @license GPL-3.0
 * @version 1.0
 */


const abindUpdate = Symbol.for('abind.update');

class ASpinner extends HTMLElement {
	// --- Attributes ---

	#active = false;
	#modal = false;
	#type = 'ring';

	// --- Private Properties ---

	#abortController;
	#button;
	#connected = false;
	#dialog;
	#icon;

	// --- Static Properties ---

	static types = ['spin', 'ring', 'dual-ring', 'pulse', 'dots', 'bars', 'warp'];

	static template = document.createElement('template');
	static {
		this.template.innerHTML = `
			<div id="wrapper">
				<dialog id="dialog" part="dialog" aria-label="Loading">
					<button id="close" type="button" part="close-button" aria-label="Close">&times;</button>

					<div id="spinner" part="spinner" role="status" aria-live="polite">
						<div id="fx" aria-hidden="true">
							<span class="shape"></span>
							<span class="shape"></span>
							<span class="shape"></span>
							<span class="shape"></span>
							<span class="shape"></span>
							<span class="shape"></span>
						</div>
						<slot id="icon"></slot>
					</div>
				</dialog>
			</div>
		`;
	}

	static observedAttributes = [
		'active',
		'modal',
		'type'
	];

	constructor() {
		super();
		this.attachShadow({ mode: 'open' });
		this.shadowRoot.adoptedStyleSheets = [sheet];
		this.shadowRoot.append(ASpinner.template.content.cloneNode(true));
		this.#dialog = this.shadowRoot.getElementById('dialog');
		this.#button = this.shadowRoot.getElementById('close');
		this.#icon = this.shadowRoot.getElementById('icon');
	}

	// --- Lifecycle ---

	attributeChangedCallback(attr, oldval, newval) {
		if (newval === oldval) return;
		switch (attr) {
		case 'active':
			this.#active = this.hasAttribute('active');
			if (this.#connected && this.isConnected) this._toggleActive(this.#active);
			globalThis[abindUpdate]?.(this, attr, this.#active);
			break;
		case 'modal':
			this.#modal = this.hasAttribute('modal');
			this.#button.part.toggle('modal', this.#modal);
			if (this.#connected && this.isConnected && this.#active) {
				if (this.#dialog.open) this.#dialog.close();
				this._toggleActive(true);
			}
			globalThis[abindUpdate]?.(this, attr, this.#modal);
			break;
		case 'type':
			this.#type = newval ?? 'spin';
			globalThis[abindUpdate]?.(this, attr, this.#type);
			break;
		}
	}

	connectedCallback() {
		this.#abortController?.abort();
		this.#abortController = new AbortController();
		const { signal } = this.#abortController;
		this.#connected = true;

		this.#button.addEventListener('click', () => {
			this.active = false;
		}, { signal });

		this.#dialog.addEventListener('close', () => {
			if (!this.#dialog.open && this.#active) {
				this.active = false;
			}
		}, { signal });

		this.#icon.addEventListener('slotchange', () => {
			this._updateHasIcon();
		}, { signal });

		this._updateHasIcon();
		if (!this.hasAttribute('type')) this.type = this.#type;
		if (this.#active) this._toggleActive(true);
	}

	disconnectedCallback() {
		this.#connected = false;
		if (this.#abortController) {
			this.#abortController.abort();
			this.#abortController = null;
		}
	}

	// --- Private ---

	_toggleActive(active = this.#active) {
		const isOpen = Boolean(active);
		this.#dialog.part.toggle('open', isOpen);
		this.#button.part.toggle('open', isOpen);

		if (isOpen) {
			if (this.#dialog.open) return;
			if (this.#modal) {
				this.#dialog.showModal();
			} else {
				this.#dialog.show();
			}
		} else if (this.#dialog.open) {
			this.#dialog.close();
		}
	}

	_updateHasIcon() {
		const hasIcon = this.#icon
			.assignedNodes({ flatten: true })
			.some((node) =>
				node.nodeType === Node.ELEMENT_NODE ||
				(node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '')
			);
		this.#icon.classList.toggle('has-icon', hasIcon);
	}

	// --- Getters / Setters ---

	get active() { return this.#active; }
	set active(value) {
		this.toggleAttribute('active', !!value);
	}

	get modal() { return this.#modal; }
	set modal(value) {
		this.toggleAttribute('modal', !!value);
	}

	get type() { return this.#type; }
	set type(value) {
		if (value == null) {
			this.removeAttribute('type');
		} else {
			this.setAttribute('type', value);
		}
	}
}

if (!customElements.get('a-spinner')) customElements.define('a-spinner', ASpinner);

export { ASpinner as default };
