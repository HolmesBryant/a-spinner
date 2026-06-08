/**
 * A custom element that renders a variety of configurable spinners
 * @file /src/a-spinner.js
 * @author Holmes Bryant <Holmes Bryant <https://github.com/HolmesBryant>
 * @license GPL-3.0
 * @version 1.0
 */

import styles from './a-spinner-shadow.css' with {type: 'css'};

const abindUpdate = Symbol.for('abind.update');

export default class ASpinner extends HTMLElement {
	// --- Attributes ---

	#active = false;

	#modal = false;

	/**
	 * spin, ring, dual-ring, pulse, bubbles, bouncing-dots, warp, newton-cradle
	 * @type {string}
	 */
	#type = 'spin';

	// --- Private Properties ---

	_abortController;
	_button;
	_connected = false;
	_dialog;
	_slot;
	_types = ['spin', 'ring', 'dual-ring', 'pulse', 'bubbles', 'bouncing-dots', 'warp'];
	_wrapper;

	// --- Static Properties ---

	static template = document.createElement('template');
	static {
		this.template.innerHTML = `
			<div id="wrapper">
				<dialog id="dialog">
					<button id="close">&times;</button>

					<div id="icon">
						<slot id="slot">☯</slot>
					</div>
				</dialog>
			</div>
		`
	}

	static observedAttributes = [
		'active',
		'modal',
		'type'
	];

	constructor() {
		super();
		this.attachShadow( {mode:'open'} );
		this.shadowRoot.adoptedStyleSheets = [styles];
		this.shadowRoot.append(ASpinner.template.content.cloneNode(true));
	}

	// --- Lifecycle ---

	attributeChangedCallback(attr, oldval, newval) {
		if (newval === oldval) return;
		switch (attr) {
		case 'active':
			this.#active = this.hasAttribute('active');
			if (!this._connected) return;
			this._toggleActive(this.#active);
			globalThis[abindUpdate]?.(this, attr, this.#active);
			break;
		case 'modal':
			this.#modal = this.hasAttribute('modal');
			if (this.#active) {
				this._dialog.close();
				this._toggleActive(true);
			}
			globalThis[abindUpdate]?.(this, attr, this.#active);
			break;
		case 'type':
			this.#type = newval;
			globalThis[abindUpdate]?.(this, attr, this.#type);
			break;
		}
	}

	connectedCallback() {
		this._abortController = new AbortController();
		this._dialog = this.shadowRoot.getElementById('dialog');
		this._slot = this.shadowRoot.getElementById('slot');
		this._wrapper = this.shadowRoot.getElementById('wrapper');
		this._button = this.shadowRoot.getElementById('close');
		this._connected = true;

		this._button.addEventListener('pointerdown', () => {
			this.active = false;
		}, { signal:this._abortController.signal });
		if (this.#active) this._toggleActive(true);
		if (!this.hasAttribute('type')) this.type = this.#type;
	}

	disconnectedCallback() {
		if (this._abortController) {
			this._abortController.abort();
			this._abortController = null;
		}
	}

	// --- Private ---

	async _toggleActive(active) {
		active = active ?? !this.#active;
		if (active && this.#modal) {
			this._dialog.showModal();
		} else if (active) {
			this._dialog.show();
		} else {
			this._dialog.addEventListener('transitionend', event => {
				this._dialog.close();
				// this._dialog.removeAttribute('style');
				this._dialog.classList.remove('fade');
			}, { once:true });

			// this._dialog.style.opacity = 0;
			this._dialog.classList.add('fade');
		}
	}

	// --- Public ---

	// --- Getters / Setters ---

	get active() { return this.#active }
	set active(value) {
		value = value != null && value !== false;
		this.toggleAttribute('active', value);
	}

	get modal() { return this.#modal }
	set modal(value) {
		value = value != null && value !== false;
		this.toggleAttribute('modal', value);
	}

	get type() { return this.#type }
	set type(value) { this.setAttribute('type', value) }
}

if (!customElements.get('a-spinner')) customElements.define('a-spinner', ASpinner);
