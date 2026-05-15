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

	/**
	 * spin, ring, dual-ring, pulse, bubbles, bouncing-dots, warp, newton-cradle
	 * @type {string}
	 */
	#type = 'spin';

	// --- Private Properties ---

	_dialog;
	_slot;
	_wrapper;

	// --- Static Properties ---

	static template = document.createElement('template');
	static {
		this.template.innerHTML = `
			<div id="wrapper">
				<dialog id="dialog">
					<slot id="slot">☯</slot>
				</dialog>
			</div>
		`
	}

	static observedAttributes = [
		'active',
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
			if (this._connected) {
				if (this.#active) {
					this._show();
				} else {
					this._hide();
				}
			}
			globalThis[abindUpdate]?.(this, 'active', this.#active);
			break;
		case 'type':
			this.#type = newval;
			globalThis[abindUpdate]?.(this, 'type', this.#type);
			break;
		}
	}

	connectedCallback() {
		this._dialog = this.shadowRoot.getElementById('dialog');
		this._slot = this.shadowRoot.getElementById('slot');
		this._wrapper = this.shadowRoot.getElementById('wrapper');
		if (this.#active) this._show();
		if (!this.hasAttribute('type')) this.type = this.#type;
	}

	disconnectedCallback() {}

	// --- Private ---

	_show() {
		this._dialog.show();
	}

	_hide() {
		this._dialog.close();
	}

	// --- Getters / Setters ---

	get active() { return this.#active }
	set active(value) {
		value = value != null && value !== false;
		this.toggleAttribute('active', value);
	}

	get type() { return this.#type }
	set type(value) { this.setAttribute('type', value) }
}

if (!customElements.get('a-spinner')) customElements.define('a-spinner', ASpinner);
