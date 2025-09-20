(function() {
	'use strict';

	const tinyslider = function() {
		const el = document.querySelectorAll('.testimonial-slider');

		if (el.length > 0) {
			const slider = tns({
				container: '.testimonial-slider',
				items: 1,
				axis: "horizontal",
				controlsContainer: "#testimonial-nav",
				swipeAngle: false,
				speed: 700,
				nav: true,
				controls: true,
				autoplay: true,
				autoplayHoverPause: true,
				autoplayTimeout: 3500,
				autoplayButtonOutput: false
			});
		}
	};
	tinyslider();

	


	const sitePlusMinus = function() {

		var value,
    		quantity = document.getElementsByClassName('quantity-container');

		function createBindings(quantityContainer) {
	      const quantityAmount = quantityContainer.getElementsByClassName('quantity-amount')[0];
	      const increase = quantityContainer.getElementsByClassName('increase')[0];
	      const decrease = quantityContainer.getElementsByClassName('decrease')[0];
	      increase.addEventListener('click', function (e) { increaseValue(e, quantityAmount); });
	      decrease.addEventListener('click', function (e) { decreaseValue(e, quantityAmount); });
	    }

	    function init() {
	        for (const i = 0; i < quantity.length; i++ ) {
						createBindings(quantity[i]);
	        }
	    };

	    function increaseValue(event, quantityAmount) {
	        value = parseInt(quantityAmount.value, 10);

	        console.log(quantityAmount, quantityAmount.value);

	        value = isNaN(value) ? 0 : value;
	        value++;
	        quantityAmount.value = value;
	    }

	    function decreaseValue(event, quantityAmount) {
	        value = parseInt(quantityAmount.value, 10);

	        value = isNaN(value) ? 0 : value;
	        if (value > 0) value--;

	        quantityAmount.value = value;
	    }
	    
	    init();
		
	};
	sitePlusMinus();


})()

// Highlight active nav item based on current URL
// This runs after DOMContentLoaded and will set the `active` class
// on the correct <li> in .custom-navbar-nav and .custom-navbar-cta.
document.addEventListener('DOMContentLoaded', function () {
	try {
		var path = window.location.pathname || '';
		// Normalize: take only the filename (e.g., '/about.html' -> 'about.html')
		var file = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

		// helper to process a nav container
		function markActive(containerSelector) {
			var navContainers = document.querySelectorAll(containerSelector);
			navContainers.forEach(function (nav) {
				var items = nav.querySelectorAll('li');
				items.forEach(function (li) {
					// remove any previously set active class
					li.classList.remove('active');
					var a = li.querySelector('a');
					if (!a) return;
					var href = a.getAttribute('href') || '';
					// Normalize href (strip query/hash)
					var hrefFile = href.split('?')[0].split('#')[0];
					// If href is empty or '#', skip
					if (!hrefFile || hrefFile === '#') return;
					// If href is a full URL, extract pathname
					try {
						if (/^https?:\/\//i.test(hrefFile)) {
							var url = new URL(hrefFile, window.location.origin);
							hrefFile = url.pathname.substring(url.pathname.lastIndexOf('/') + 1) || 'index.html';
						}
					} catch (e) {
						// ignore
					}

					// Match exact filename OR index.html when root requested
					if (hrefFile === file || (file === '' && hrefFile === 'index.html')) {
						li.classList.add('active');
					}
				});
			});
		}

		markActive('.custom-navbar-nav');
		markActive('.custom-navbar-cta');
	} catch (err) {
		// don't break the rest of scripts
		console.error('Error marking active nav item:', err);
	}
});

// Contact form handler: attach after DOM is ready
document.addEventListener('DOMContentLoaded', function () {
	try {
		var form = document.getElementById('contact-form');
		if (!form) return;
		var submitBtn = document.getElementById('contact-submit');

		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var name = document.getElementById('fname') ? document.getElementById('fname').value.trim() : '';
			var email = document.getElementById('email') ? document.getElementById('email').value.trim() : '';
			var message = document.getElementById('message') ? document.getElementById('message').value.trim() : '';

			// simple validation
			if (!name) { alert('Пожалуйста, укажите имя.'); return; }
			if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('Пожалуйста, введите корректный email.'); return; }
			if (!message) { alert('Пожалуйста, введите сообщение.'); return; }

			// disable button while sending
			if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Отправляем...'; }

			sendContactToTelegram(name, email, message).then(function (ok) {
				if (ok) {
					alert('Сообщение успешно отправлено. Мы свяжемся с вами.');
					form.reset();
				} else {
					alert('Не удалось отправить сообщение. Попробуйте позже.');
				}
			}).catch(function (err) {
				console.error('contact send error', err);
				alert('Ошибка при отправке сообщения. Попробуйте позже.');
			}).finally(function () {
				if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Отправить'; }
			});

		});
	} catch (e) {
		console.error('Contact form init error', e);
	}
});

// Simple cart implementation for shop page
(function () {
	try {
		var CART_KEY = 'simpleCart';
		var cart = {};

		function loadCart() {
			try {
				var raw = sessionStorage.getItem(CART_KEY);
				cart = raw ? JSON.parse(raw) : {};
			} catch (e) {
				cart = {};
			}
		}

		function saveCart() {
			try {
				sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
			} catch (e) {}
		}

		function calcTotal() {
			var total = 0;
			Object.keys(cart).forEach(function (id) {
				var it = cart[id];
				total += (it.price * it.qty);
			});
			return total;
		}

		function renderCart() {
			var container = document.getElementById('cart-items');
			var totalEl = document.getElementById('cart-total');
			if (!container || !totalEl) return;
			container.innerHTML = '';
			Object.keys(cart).forEach(function (id) {
				var it = cart[id];
				var row = document.createElement('div');
				row.className = 'd-flex align-items-center justify-content-between py-1';
				row.setAttribute('data-id', id);
				row.innerHTML = '\n          <div class="d-flex align-items-center">\n            <div class="me-3">' + escapeHtml(it.name) + '</div>\n            <div class="text-muted">' + it.price + ' сом</div>\n          </div>\n          <div class="d-flex align-items-center">\n            <button class="btn btn-sm btn-outline-secondary cart-decrease me-2">−</button>\n            <div class="cart-qty me-2">' + it.qty + '</div>\n            <button class="btn btn-sm btn-outline-secondary cart-increase me-3">+</button>\n          </div>\n        ';
				container.appendChild(row);
			});
			totalEl.textContent = calcTotal() + ' сом';
		}

		function escapeHtml(s) {
			return String(s).replace(/[&<>"'`]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;","`":"&#96;"}[c]; });
		}

		function addToCart(id, name, price) {
			if (!id) return;
			price = Number(price) || 0;
			if (!cart[id]) {
				cart[id] = { id: id, name: name, price: price, qty: 1 };
			} else {
				cart[id].qty += 1;
			}
			saveCart();
			renderCart();
		}

		function changeQty(id, delta) {
			if (!cart[id]) return;
			cart[id].qty += delta;
			if (cart[id].qty <= 0) {
				delete cart[id];
			}
			saveCart();
			renderCart();
		}

		// Direct Telegram send (WARNING: token visible in client)
		function sendOrderDirectToTelegram(phone, items, total) {
			return new Promise(function (resolve, reject) {
				try {
					var BOT_TOKEN = '8331776131:AAFrG2sU3QGmP03Lso331-2TEFcBy_E1fVU'; // provided token
					var CHAT_ID = '1645806525';
					var lines = [];
					lines.push('Новый заказ от ' + phone);
					lines.push('--------------');
					if (items && items.length) {
						items.forEach(function (it) {
							lines.push(it.name + ' — ' + it.qty + ' x ' + it.price + ' = ' + (it.qty * it.price));
						});
					}
					lines.push('--------------');
					lines.push('Итого: ' + total);
					var text = encodeURIComponent(lines.join('\n'));
					var url = 'https://api.telegram.org/bot' + BOT_TOKEN + '/sendMessage?chat_id=' + CHAT_ID + '&text=' + text;
					fetch(url, { method: 'GET' }).then(function (res) { return res.json(); }).then(function (data) {
						if (data && data.ok) return resolve(true);
						console.error('tg send error', data);
						return resolve(false);
					}).catch(function (err) { reject(err); });
				} catch (e) { reject(e); }
			});
		}

		// expose send functions to global scope for pages that have handlers outside this IIFE
		try {
			window.sendContactToTelegram = sendContactToTelegram;
			window.sendOrderDirectToTelegram = sendOrderDirectToTelegram;
		} catch (e) {
			// ignore if window not available
		}

		// Send contact form message to Telegram (reuses BOT token/chat id)
		function sendContactToTelegram(name, email, message) {
			return new Promise(function (resolve, reject) {
				try {
					var BOT_TOKEN = '8331776131:AAFrG2sU3QGmP03Lso331-2TEFcBy_E1fVU'; // provided token
					var CHAT_ID = '1645806525';
					var lines = [];
					lines.push('Новое сообщение с контактной формы');
					lines.push('--------------');
					lines.push('Имя: ' + (name || '-'));
					lines.push('Email: ' + (email || '-'));
					lines.push('Сообщение: ' + (message || '-'));
					var text = encodeURIComponent(lines.join('\n'));
					var url = 'https://api.telegram.org/bot' + BOT_TOKEN + '/sendMessage?chat_id=' + CHAT_ID + '&text=' + text;
					fetch(url, { method: 'GET' }).then(function (res) { return res.json(); }).then(function (data) {
						if (data && data.ok) return resolve(true);
						console.error('tg send error', data);
						return resolve(false);
					}).catch(function (err) { reject(err); });
				} catch (e) { reject(e); }
			});
		}

		// attach add-to-cart listeners
		document.addEventListener('click', function (e) {
			var t = e.target;
			if (t && t.classList.contains('add-to-cart')) {
				e.preventDefault();
				var id = t.getAttribute('data-id');
				var name = t.getAttribute('data-name') || 'Товар';
				var price = Number(t.getAttribute('data-price')) || 0;
				addToCart(id, name, price);
			}
			// increase/decrease on cart panel
			if (t && t.classList.contains('cart-increase')) {
				var row = t.closest('[data-id]');
				if (!row) return;
				var id = row.getAttribute('data-id');
				changeQty(id, 1);
			}
			if (t && t.classList.contains('cart-decrease')) {
				var row = t.closest('[data-id]');
				if (!row) return;
				var id = row.getAttribute('data-id');
				changeQty(id, -1);
			}
		});

		// checkout button handler: prompt for phone and send order to server
		var checkoutBtn = document.getElementById('checkout-btn');
		if (checkoutBtn) {
			checkoutBtn.addEventListener('click', function () {
				saveCart();
				// collect phone
				var phone = prompt('Введите номер телефона для связи (например +996...)');
				if (!phone) {
					alert('Номер телефона обязателен для оформления заказа');
					return;
				}

				// prepare items
				var items = Object.keys(cart).map(function (id) { return cart[id]; });
				var total = calcTotal();

				// send directly to Telegram (bot token will be visible in client)
				try {
					sendOrderDirectToTelegram(phone, items, total).then(function (ok) {
						if (ok) {
							alert('Заказ отправлен. Спасибо!');
							// clear cart
							cart = {};
							saveCart();
							renderCart();
						} else {
							alert('Ошибка отправки заказа. Попробуйте позже.');
						}
					}).catch(function (err) {
						console.error('Send error', err);
						alert('Ошибка отправки заказа. Попробуйте позже.');
					});
				} catch (e) {
					console.error(e);
					alert('Ошибка отправки заказа. Попробуйте позже.');
				}
			});
		}

		// init
		loadCart();
		renderCart();

	} catch (err) {
		console.error('Cart error', err);
	}
})();