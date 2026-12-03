var primary_color, secondery_color;
$(document).ready(function () {
	primary_color = window.getComputedStyle(document.body).getPropertyValue('--primary-color');
	secondery_color = window.getComputedStyle(document.body).getPropertyValue('--secondery-color');
});

function getURLVar(key) {
	var value = [];

	var query = String(document.location).split('?');

	if (query[1]) {
		var part = query[1].split('&');

		for (i = 0; i < part.length; i++) {
			var data = part[i].split('=');

			if (data[0] && data[1]) {
				value[data[0]] = data[1];
			}
		}

		if (value[key]) {
			return value[key];
		} else {
			return '';
		}
	}
}

$(document).ready(function () {
	// Highlight any found errors
	$('.text-danger').each(function () {
		var element = $(this).parent().parent();

		if (element.hasClass('form-group')) {
			element.addClass('has-error');
		}
	});

	// Currency
	$('.form-currency .currency-select').on('click', function (e) {
		e.preventDefault();

		$('.form-currency input[name=\'code\']').val($(this).attr('name'));

		$('.form-currency').submit();
	});

	// Language
	$('.form-language .language-select').on('click', function (e) {
		e.preventDefault();

		$('.form-language input[name=\'code\']').val($(this).attr('name'));

		$('.form-language').submit();
	});

	/* Search */
	$('#search input[name=\'search\']').parent().find('button').on('click', function () {
        var url = $('base').attr('href') + 'index.php?route=product/search';
        var value = $(this).parent().find('input[name=\'search\']').val();
        if (value) {
            url += '&search=' + encodeURIComponent(value);
            location = url;
        } else {

            if (document.dir == "rtl") {
                var btnOk = "موافق";
                var content = "يرجى إدخال كلمة البحث";
                var title = "عفواً"
            } else {
                var btnOk = "OK";
                var content = "Please insert the keyword";
                var title = "Sorry"
            }

            Swal.fire({
                title: title,
                html: content,
                icon: "error",
                showCancelButton: false,
                confirmButtonColor: secondery_color,
                confirmButtonText: btnOk,
                allowEnterKey: false
            });

        }
	});

	$('#search input[name=\'search\']').on('keydown', function (e) {
		if (e.keyCode == 13) {
			$('header #search input[name=\'search\']').parent().find('button').trigger('click');
		}
	});

	// Menu
	$('#menu .dropdown-menu').each(function () {
		var menu = $('#menu').offset();
		var dropdown = $(this).parent().offset();

		var i = (dropdown.left + $(this).outerWidth()) - (menu.left + $('#menu').outerWidth());

		if (i > 0) {
			$(this).css('margin-left', '-' + (i + 10) + 'px');
		}
	});

	// Product List
	$('#list-view').click(function () {
		$('#content .product-grid > .clearfix').remove();

		$('#content .row > .product-grid').attr('class', 'product-layout product-list col-xs-12');
		$('#grid-view').removeClass('active');
		$('#list-view').addClass('active');

		localStorage.setItem('display', 'list');
	});

	// Product Grid
	$('#grid-view').click(function () {
		// What a shame bootstrap does not take into account dynamically loaded columns
		var cols = $('#column-right, #column-left').length;

		if (cols == 2) {
			$('#content .product-list').attr('class', 'product-layout product-grid col-lg-6 col-md-6 col-sm-12 col-xs-12');
		} else if (cols == 1) {
			$('#content .product-list').attr('class', 'product-layout product-grid col-lg-4 col-md-4 col-sm-6 col-xs-12');
		} else {
			$('#content .product-list').attr('class', 'product-layout product-grid col-lg-3 col-md-3 col-sm-6 col-xs-12');
		}

		$('#list-view').removeClass('active');
		$('#grid-view').addClass('active');

		localStorage.setItem('display', 'grid');
	});

	if (localStorage.getItem('display') == 'list') {
		$('#list-view').trigger('click');
		$('#list-view').addClass('active');
	} else {
		$('#grid-view').trigger('click');
		$('#grid-view').addClass('active');
	}

	// Checkout
	$(document).on('keydown', '#collapse-checkout-option input[name=\'email\'], #collapse-checkout-option input[name=\'password\']', function (e) {
		if (e.keyCode == 13) {
			$('#collapse-checkout-option #button-login').trigger('click');
		}
	});

	// tooltips on hover
	$('[data-toggle=\'tooltip\']').tooltip({ container: 'body' });

	// Makes tooltips work on ajax generated content
	$(document).ajaxStop(function () {
		$('[data-toggle=\'tooltip\']').tooltip({ container: 'body' });
	});
});

// Cart add remove functions
var cart = {
	'add': function (product_id, quantity) {
		$.ajax({
			url: 'index.php?route=checkout/cart/add',
			type: 'post',
			data: 'product_id=' + product_id + '&quantity=' + (typeof (quantity) != 'undefined' ? quantity : 1),
			dataType: 'json',
			beforeSend: function () {
                $('.tool[data-id="' + product_id + '"] ').addClass('isLoading');
			},
			complete: function () {
                $('.tool[data-id="' + product_id + '"] ').removeClass('isLoading');
			},
			success: function (json) {
				$('.alert-dismissible, .text-danger').remove();

				if (json['redirect']) {
					location = json['redirect'];
				}

				if (json['success']) {

                    if (OC_ENV == 'PROD') {
                        dataLayer.push({
                            'event': 'addToCart',
                            'ecommerce': {
                                'currencyCode': json['currency'],
                                'source': 'listing-page',
                                'add': {
                                    'products': [{
                                        'name': json['product_info']['name'],
                                        'id': json['product_info']['product_id'],
                                        'price': json['product_info']['price'],
                                        'content_type': 'product',
                                        'quantity': quantity
                                    }]
                                }
                            }
                        });
                    }


                    $('.tool.add_to_cart[data-id="' + product_id + '"]').addClass('hidden').parent().find('.added_to_cart').removeClass('hidden').attr('data-id', json['cart_id']);

					// Need to set timeout otherwise it wont update the total
					setTimeout(function () {
                        $('.items-count').html(json['items_count']);
                        $('.items-count').addClass('has_products');
                        if (json['items_count'] == 1) {
                            $('.cart-ico').trigger('click');
                        }
					}, 100);

                    $('#modal-offer').modal('hide');

                    if (json['offer']) {
                        showOffer(json['offer']);
                    }

					$('.cartMenu').load('index.php?route=common/cart/info ul li');
				}
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
			}
		});
	},
	'update': function (key, quantity) {
		$.ajax({
			url: 'index.php?route=checkout/cart/edit',
			type: 'post',
			data: 'key=' + key + '&q=' + (typeof (quantity) != 'undefined' ? quantity : 1),
			dataType: 'json',
			beforeSend: function () {
                $('.cartLoader').addClass('active');
                $('.shoppingcart-loader').html('<div class="loader-wrap"><div class="cssload-box-loading"></div><i class="fa fa-bolt" aria-hidden="true"></i></div><div class="loader-overlay"></div>');
			},
			success: function (json) {
				// Need to set timeout otherwise it wont update the total
				setTimeout(function () {
                    $('.items-count').html(json['items_count']);
                    
                    if (json['items_count'] > 0) {
                        $('.items-count').addClass('has_products');
                    } else {
                        $('.items-count').removeClass('has_products');
                    }

                    if (quantity == 0) {
                        $('.tool.added_to_cart[data-id="' + key + '"]').addClass('hidden').parent().find('.add_to_cart').removeClass('hidden');
                    }
				}, 100);

				if (typeof MPSHOPPINGCART !== 'undefined') {
					MPSHOPPINGCART.refresh();
                }
                $('.cartMenu').load('index.php?route=common/cart/info ul li');
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
			}
		});
	},
	'remove': function (key) {
		$.ajax({
			url: 'index.php?route=checkout/cart/remove',
			type: 'post',
			data: 'key=' + key,
			dataType: 'json',
			beforeSend: function () {
				$('.cartLoader').addClass('active');
			},
			success: function (json) {
				// Need to set timeout otherwise it wont update the total
				setTimeout(function () {
                    $('.items-count').html(json['items_count']);
                    
                    if (json['items_count'] == 0) {
                        $('.items-count').removeClass('has_products');
                    }

                    $('.tool.added_to_cart[data-id="' + key + '"]').addClass('hidden').parent().find('.add_to_cart').removeClass('hidden');
				}, 100);

				if (getURLVar('route') == 'checkout/cart' || getURLVar('route') == 'checkout/checkout') {
					location = 'index.php?route=checkout/cart';
				} else {
					$('.cartMenu').load('index.php?route=common/cart/info ul li');
				}

				if (typeof MPSHOPPINGCART !== 'undefined') {
					MPSHOPPINGCART.refresh();
                }
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
			}
		});
	}
}

var voucher = {
	'add': function () {

	},
	'remove': function (key) {
		$.ajax({
			url: 'index.php?route=checkout/cart/remove',
			type: 'post',
			data: 'key=' + key,
			dataType: 'json',
			beforeSend: function () {
				$('.mo-dropdown-cart > button').button('loading');
			},
			complete: function () {
				$('.mo-dropdown-cart > button').button('reset');
			},
			success: function (json) {
				// Need to set timeout otherwise it wont update the total
				setTimeout(function () {
                    $('.items-count').html(json['items_count']);
                    if (json['items_count'] > 0) {
                        $('.items-count').addClass('has_products');
                    } else {
                        $('.items-count').removeClass('has_products');
                    }
				}, 100);

				if (getURLVar('route') == 'checkout/cart' || getURLVar('route') == 'checkout/checkout') {
					location = 'index.php?route=checkout/cart';
				} else {
					$('.cartMenu').load('index.php?route=common/cart/info ul li');
				}
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
			}
		});
	}
}

var wishlist = {
	'add': function (product_id) {
		$.ajax({
			url: 'index.php?route=account/wishlist/add',
			type: 'post',
			data: 'product_id=' + product_id,
			dataType: 'json',
			success: function (json) {
				$('.alert-dismissible').remove();

				if (json['redirect']) {
					location = json['redirect'];
				}

				if (json['success']) {

					if (document.dir == 'rtl') {
						var continue_btn = 'متابعة التسوق';
					} else {
						var continue_btn = 'Continue shopping';
					}

					Swal.fire({
						title: '',
						html: json['success'],
						icon: 'success',
						showCancelButton: true,
						showConfirmButton: false,
						cancelButtonColor: secondery_color,
						cancelButtonText: continue_btn,
					});
				}

				$('#wishlist-total span').html(json['total']);
				$('#wishlist-total').attr('title', json['total']);

				// $('html, body').animate({ scrollTop: 0 }, 'slow');
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
			}
		});
	},
	'remove': function () {

	}
}

var compare = {
	'add': function (product_id) {
		$.ajax({
			url: 'index.php?route=product/compare/add',
			type: 'post',
			data: 'product_id=' + product_id,
			dataType: 'json',
			success: function (json) {
				$('.alert-dismissible').remove();

				if (json['success']) {
					$('#content').parent().before('<div class="alert alert-success alert-dismissible"><i class="fa fa-check-circle"></i> ' + json['success'] + ' <button type="button" class="close" data-dismiss="alert">&times;</button></div>');
					if (document.dir == 'rtl') {
						var continue_btn = 'متابعة التسوق';
					} else {
						var continue_btn = 'Continue shopping';
					}

					Swal.fire({
						title: '',
						html: json['success'],
						icon: 'success',
						showCancelButton: true,
						showConfirmButton: false,
						cancelButtonColor: secondery_color,
						cancelButtonText: continue_btn,
					});
					$('#compare-total').html(json['total']);

					// $('html, body').animate({ scrollTop: 0 }, 'slow');
				}
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
			}
		});
	},
	'remove': function () {

	}
}

const showOffer = (offer) => {

    $('#modal-offer').remove();

    $('body').append(offer);

    setTimeout(() => {
        $('#modal-offer').modal('show');
    }, 1000);
}

/* Agree to Terms */
$(document).delegate('.agree', 'click', function (e) {
	e.preventDefault();

	$('#modal-agree').remove();

	var element = this;

	$.ajax({
		url: $(element).attr('href'),
		type: 'get',
		dataType: 'html',
		success: function (data) {
			html = '<div id="modal-agree" class="modal">';
			html += '  <div class="modal-dialog">';
			html += '    <div class="modal-content">';
			html += '      <div class="modal-header">';
			html += '        <button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>';
			html += '        <h4 class="modal-title">' + $(element).text() + '</h4>';
			html += '      </div>';
			html += '      <div class="modal-body">' + data + '</div>';
			html += '    </div>';
			html += '  </div>';
			html += '</div>';

			$('body').append(html);

			$('#modal-agree').modal('show');
		}
	});
});

// Autocomplete */
(function ($) {
	$.fn.autocomplete = function (option) {
		return this.each(function () {
			this.timer = null;
			this.items = new Array();

			$.extend(this, option);

			$(this).attr('autocomplete', 'off');

			// Focus
			$(this).on('focus', function () {
				this.request();
			});

			// Blur
			$(this).on('blur', function () {
				setTimeout(function (object) {
					object.hide();
				}, 200, this);
			});

			// Keydown
			$(this).on('keydown', function (event) {
				switch (event.keyCode) {
					case 27: // escape
						this.hide();
						break;
					default:
						this.request();
						break;
				}
			});

			// Click
			this.click = function (event) {
				event.preventDefault();

				value = $(event.target).parent().attr('data-value');

				if (value && this.items[value]) {
					this.select(this.items[value]);
				}
			}

			// Show
			this.show = function () {
				var pos = $(this).position();

				$(this).siblings('ul.dropdown-menu').css({
					top: pos.top + $(this).outerHeight(),
					left: pos.left
				});

				$(this).siblings('ul.dropdown-menu').show();
			}

			// Hide
			this.hide = function () {
				$(this).siblings('ul.dropdown-menu').hide();
			}

			// Request
			this.request = function () {
				clearTimeout(this.timer);

				this.timer = setTimeout(function (object) {
					object.source($(object).val(), $.proxy(object.response, object));
				}, 200, this);
			}

			// Response
			this.response = function (json) {
				html = '';

				if (json.length) {
					for (i = 0; i < json.length; i++) {
						this.items[json[i]['value']] = json[i];
					}

					for (i = 0; i < json.length; i++) {
						if (!json[i]['category']) {
							html += '<li data-value="' + json[i]['value'] + '"><a href="#">' + json[i]['label'] + '</a></li>';
						}
					}

					// Get all the ones with a categories
					var category = new Array();

					for (i = 0; i < json.length; i++) {
						if (json[i]['category']) {
							if (!category[json[i]['category']]) {
								category[json[i]['category']] = new Array();
								category[json[i]['category']]['name'] = json[i]['category'];
								category[json[i]['category']]['item'] = new Array();
							}

							category[json[i]['category']]['item'].push(json[i]);
						}
					}

					for (i in category) {
						html += '<li class="dropdown-header">' + category[i]['name'] + '</li>';

						for (j = 0; j < category[i]['item'].length; j++) {
							html += '<li data-value="' + category[i]['item'][j]['value'] + '"><a href="#">&nbsp;&nbsp;&nbsp;' + category[i]['item'][j]['label'] + '</a></li>';
						}
					}
				}

				if (html) {
					this.show();
				} else {
					this.hide();
				}

				$(this).siblings('ul.dropdown-menu').html(html);
			}

			$(this).after('<ul class="dropdown-menu"></ul>');
			$(this).siblings('ul.dropdown-menu').delegate('a', 'click', $.proxy(this.click, this));

		});
	}
})(window.jQuery);
