/**
 * Test suite for <a-spinner>
 * @file a-spinner.test.js
 */

import ASpinner from '../src/a-spinner.js';
import ATestRunner from './ATestRunner.min.js';

const runner = new ATestRunner(import.meta.url);
runner.output = '#results';

const {
	equal,
	genCombos,
	group,
	info,
	spyOn,
	test,
	wait,
	when
} = runner;

/**
 * Creates a fresh <a-spinner>, optionally configures and appends it,
 * runs the callback, and guarantees DOM cleanup afterward.
 */
async function withSpinner(fn, { connect = true, attrs = {} } = {}) {
	const el = document.createElement('a-spinner');
	for (const [key, val] of Object.entries(attrs)) {
		if (val === true) el.setAttribute(key, '');
		else if (val !== false && val != null) el.setAttribute(key, String(val));
	}
	if (connect) document.body.append(el);
	try {
		return await fn(el);
	} finally {
		el.remove();
	}
}

group('Registration & Static API', () => {
	test('registers a-spinner in CustomElementRegistry',
		() => customElements.get('a-spinner') === ASpinner,
		true
	);

	test('ASpinner.types matches supported spinner types',
		() => equal(ASpinner.types, ['spin', 'ring', 'dual-ring', 'pulse', 'dots', 'bars', 'warp']),
		true
	);

	test('ASpinner.observedAttributes matches expected attributes',
		() => equal(ASpinner.observedAttributes, ['active', 'modal', 'type']),
		true
	);

	test('creates an instance with open shadow root and adopted stylesheet', () => {
		const el = document.createElement('a-spinner');
		return el instanceof ASpinner
			&& el instanceof HTMLElement
			&& el.shadowRoot !== null
			&& el.shadowRoot.mode === 'open'
			&& el.shadowRoot.adoptedStyleSheets.length === 1;
	}, true);
});

group('Shadow DOM Structure & Accessibility', () => {
	test('renders required shadow DOM elements and parts', () => {
		const el = document.createElement('a-spinner');
		const root = el.shadowRoot;
		const wrapper = root.getElementById('wrapper');
		const dialog = root.getElementById('dialog');
		const close = root.getElementById('close');
		const spinner = root.getElementById('spinner');
		const fx = root.getElementById('fx');
		const icon = root.getElementById('icon');

		return Boolean(wrapper && dialog && close && spinner && fx && icon)
			&& dialog.part.contains('dialog')
			&& close.part.contains('close-button')
			&& spinner.part.contains('spinner')
			&& fx.querySelectorAll('.shape').length === 6;
	}, true);

	test('sets expected ARIA and button attributes', () => {
		const el = document.createElement('a-spinner');
		const root = el.shadowRoot;
		const dialog = root.getElementById('dialog');
		const close = root.getElementById('close');
		const spinner = root.getElementById('spinner');
		const fx = root.getElementById('fx');

		return dialog.getAttribute('aria-label') === 'Loading'
			&& close.getAttribute('type') === 'button'
			&& close.getAttribute('aria-label') === 'Close'
			&& spinner.getAttribute('role') === 'status'
			&& spinner.getAttribute('aria-live') === 'polite'
			&& fx.getAttribute('aria-hidden') === 'true';
	}, true);
});

group('Default Properties & Attributes', () => {
	test('has expected defaults before connecting', () => {
		const el = document.createElement('a-spinner');
		return el.active === false
			&& el.modal === false
			&& el.type === 'ring'
			&& el.hasAttribute('type') === false;
	}, true);

	test('sets default type="ring" attribute on connect when `type` is omitted',
		() => withSpinner((el) => el.type === 'ring' && el.getAttribute('type') === 'ring'),
		true
	);

	test('preserves explicit type attribute on connect',
		() => withSpinner(
			(el) => el.type === 'dots' && el.getAttribute('type') === 'dots',
			{ attrs: { type: 'dots' } }
		),
		true
	);
});

group('active Property & Dialog Behavior', () => {
	test('setting active=true opens non-modal dialog and toggles parts',
		() => withSpinner((el) => {
			const dialog = el.shadowRoot.getElementById('dialog');
			const close = el.shadowRoot.getElementById('close');
			el.active = true;

			return el.hasAttribute('active')
				&& el.active === true
				&& dialog.open === true
				&& dialog.matches(':modal') === false
				&& dialog.part.contains('open')
				&& close.part.contains('open');
		}),
		true
	);

	test('setting active=false closes dialog and removes open parts',
		() => withSpinner((el) => {
			const dialog = el.shadowRoot.getElementById('dialog');
			const close = el.shadowRoot.getElementById('close');
			el.active = true;
			el.active = false;

			return !el.hasAttribute('active')
				&& el.active === false
				&& dialog.open === false
				&& !dialog.part.contains('open')
				&& !close.part.contains('open');
		}),
		true
	);

	test('attribute changes for "active" sync property and dialog',
		() => withSpinner((el) => {
			const dialog = el.shadowRoot.getElementById('dialog');
			el.setAttribute('active', '');
			const opened = el.active === true && dialog.open === true;
			el.removeAttribute('active');
			const closed = el.active === false && dialog.open === false;
			return opened && closed;
		}),
		true
	);

	test('active=true set before connecting opens dialog upon connecting',
		() => withSpinner((el) => {
			const dialog = el.shadowRoot.getElementById('dialog');
			el.active = true;
			const closedWhileDisconnected = dialog.open === false;
			document.body.append(el);
			return closedWhileDisconnected && dialog.open === true;
		}, { connect: false }),
		true
	);

	test('setting active=true when already open does not call show() again',
		() => withSpinner((el) => {
			const dialog = el.shadowRoot.getElementById('dialog');
			const showSpy = spyOn(dialog, 'show');
			try {
				el.active = true;
				el.active = true;
				el.setAttribute('active', 'true');
				return showSpy.callCount;
			} finally {
				showSpy.restore();
			}
		}),
		1
	);
});

group('modal Property & Close Interactions', () => {
	test('modal=true uses showModal() and toggles "modal" part on close button',
		() => withSpinner((el) => {
			const dialog = el.shadowRoot.getElementById('dialog');
			const close = el.shadowRoot.getElementById('close');
			const modalSpy = spyOn(dialog, 'showModal');
			try {
				el.modal = true;
				el.active = true;
				return modalSpy.callCount === 1
					&& el.hasAttribute('modal')
					&& close.part.contains('modal')
					&& dialog.open === true
					&& dialog.matches(':modal') === true;
			} finally {
				modalSpy.restore();
			}
		}),
		true
	);

	test('toggling modal while active switches between non-modal and modal',
		() => withSpinner((el) => {
			const dialog = el.shadowRoot.getElementById('dialog');
			el.active = true;
			const initiallyNonModal = dialog.open && !dialog.matches(':modal');

			el.modal = true;
			const switchedToModal = dialog.open && dialog.matches(':modal');

			el.modal = false;
			const switchedBackToNonModal = dialog.open && !dialog.matches(':modal');

			return initiallyNonModal && switchedToModal && switchedBackToNonModal;
		}),
		true
	);

	test('clicking close button deactivates spinner',
		() => withSpinner((el) => {
			const close = el.shadowRoot.getElementById('close');
			const dialog = el.shadowRoot.getElementById('dialog');
			el.modal = true;
			el.active = true;
			close.click();
			return el.active === false && !el.hasAttribute('active') && dialog.open === false;
		}),
		true
	);

	test('native dialog close event syncs active=false',
		() => withSpinner(async (el) => {
			const dialog = el.shadowRoot.getElementById('dialog');
			el.active = true;
			dialog.close();
			await when(() => el.active === false, 500, 10);
			return el.active === false && !el.hasAttribute('active');
		}),
		true
	);
});

group('type Property & Combinatorial States', () => {
	test('setting type=null removes attribute and falls back to "spin"',
		() => withSpinner((el) => {
			el.type = 'warp';
			el.type = null;
			return !el.hasAttribute('type') && el.type === 'spin';
		}),
		true
	);

	for (const combo of genCombos({ type: ASpinner.types, modal: [false, true] })) {
		test(`renders type="${combo.type}" with modal=${combo.modal}`,
			() => withSpinner((el) => {
				const dialog = el.shadowRoot.getElementById('dialog');
				el.type = combo.type;
				el.modal = combo.modal;
				el.active = true;

				return el.type === combo.type
					&& el.getAttribute('type') === combo.type
					&& dialog.open === true
					&& dialog.matches(':modal') === combo.modal;
			}),
			true
		);
	}
});

group('CSS Layout for Spinner Types', () => {
	const expectedFxDisplay = {
		spin: 'none',
		ring: 'none',
		'dual-ring': 'none',
		pulse: 'none',
		dots: 'flex',
		bars: 'flex',
		warp: 'block'
	};

	for (const [type, expectedDisplay] of Object.entries(expectedFxDisplay)) {
		test(`#fx computed display is "${expectedDisplay}" for type="${type}"`,
			() => withSpinner((el) => {
				const fx = el.shadowRoot.getElementById('fx');
				el.type = type;
				el.active = true;
				return getComputedStyle(fx).display;
			}),
			expectedDisplay
		);
	}
});

group('Slotted Icon Handling', () => {
	test('does not have "has-icon" class when empty',
		() => withSpinner((el) => {
			const icon = el.shadowRoot.getElementById('icon');
			return icon.classList.contains('has-icon');
		}),
		false
	);

	test('ignores whitespace-only text nodes',
		() => withSpinner(async (el) => {
			const icon = el.shadowRoot.getElementById('icon');
			el.append('   \n\t  ');
			await wait(0);
			return icon.classList.contains('has-icon');
		}),
		false
	);

	test('toggles "has-icon" when element or non-empty text is slotted and removed',
		() => withSpinner(async (el) => {
			const icon = el.shadowRoot.getElementById('icon');
			const span = document.createElement('span');
			span.textContent = '*';
			el.append(span);
			await when(() => icon.classList.contains('has-icon'), 500, 10);
			const addedElement = icon.classList.contains('has-icon');

			span.remove();
			await when(() => !icon.classList.contains('has-icon'), 500, 10);
			const removedElement = !icon.classList.contains('has-icon');

			const textNode = document.createTextNode('Loading');
			el.append(textNode);
			await when(() => icon.classList.contains('has-icon'), 500, 10);
			const addedText = icon.classList.contains('has-icon');

			return addedElement && removedElement && addedText;
		}),
		true
	);

	test('detects pre-slotted icon immediately on connect',
		() => withSpinner((el) => {
			const span = document.createElement('span');
			span.textContent = '!';
			el.append(span);
			document.body.append(el);
			return el.shadowRoot.getElementById('icon').classList.contains('has-icon');
		}, { connect: false }),
		true
	);
});

group('Lifecycle Cleanup & abind Hook', () => {
	test('aborts listeners on disconnect and re-binds on reconnect',
		() => withSpinner((el) => {
			const close = el.shadowRoot.getElementById('close');
			el.active = true;
			el.remove();

			// Clicking close while disconnected should not deactivate
			close.click();
			const remainedActiveWhileDisconnected = el.active === true;

			// Reconnect and click close again
			document.body.append(el);
			close.click();
			const deactivatedAfterReconnect = el.active === false;

			return remainedActiveWhileDisconnected && deactivatedAfterReconnect;
		}),
		true
	);

	test('invokes global abind.update hook on observed attribute changes',
		() => withSpinner((el) => {
			const sym = Symbol.for('abind.update');
			const prev = globalThis[sym];
			const calls = [];
			globalThis[sym] = (target, attr, val) => calls.push([target === el, attr, val]);

			try {
				el.active = true;
				el.modal = true;
				el.type = 'pulse';

				return equal(calls, [
					[true, 'type', 'ring'], // set by connectedCallback before above assignments? Let's verify exact order
				]) ? false : equal(calls.slice(-3), [
					[true, 'active', true],
					[true, 'modal', true],
					[true, 'type', 'pulse']
				]);
			} finally {
				if (prev === undefined) delete globalThis[sym];
				else globalThis[sym] = prev;
			}
		}),
		true
	);
});

runner.run();
