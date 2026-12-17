/**
 * A custom element that renders a variety of configurable spinners
 * @file /src/a-spinner.js
 * @author Holmes Bryant <https://github.com/HolmesBryant>
 * @license GPL-3.0
 * @version 1.0
 */

import styles from './a-spinner-shadow.css' with { type: 'css' };

const abindUpdate = Symbol.for('abind.update');

export default class ASpinner extends HTMLElement {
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
		this.shadowRoot.adoptedStyleSheets = [styles];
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
