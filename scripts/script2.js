new WOW({
    animateClass: 'animate__animated',
}).init();

$('.open-popup-link').magnificPopup({
    type:'inline',
    midClick: true // Allow opening popup on middle mouse click. Always set it to true if you don't provide alternative source in href.
});

$('.product-image').magnificPopup({
    type:'image'
});

$(document).ready(function() {
    // Изменение заголовка
    $('h1.double-title').html("Самая крутая пицца ждет <span>только в нашем ресторане</span>");

    // Изменение цвета заголовка продуктов
    $('#products-title').css('color', '#000');

    // Стилизация кнопок
    $('.btn:not(#no-touch)').css({
        'background-color': 'transparent',
        'border': '1px solid rgb(255, 175, 24)',
        'color': 'rgb(255, 175, 24)'
    });

    // Установка placeholder
    let productInput = $('#product-input');
    productInput.attr('placeholder', 'Имя');

    // Обновление года в футере
    $('.rights span').text((new Date()).getFullYear());

    // Добавление звёздочки к нечётным продуктам
    $('.product:nth-child(even)').find('.product-title').each(function() {
        $(this).text($(this).text() + '*');
    });

    // Скролл к продуктам
    $('#choose-pizza').click(function() {
        $('.products')[0].scrollIntoView({behavior: 'smooth'});
    });

    // Обработчик добавления в корзину

    $('.btn-add-to-cart').click(function(e) {
        productInput.val($(e.target).closest('.product').find('.product-title').text());
        $('#order-form')[0].scrollIntoView({behavior: 'smooth'});
    });

    let phoneInput = $('#phone-input');
    phoneInput.inputmask({"mask": "(999) 999-9999"});


    // Оформление заказа
    $('#create-order').click(function() {
        let addressInput = $('#address-input');


        if (!productInput.val()) {
            alert('Заполните пиццу');
            return;
        }
        if (!addressInput.val()) {
            alert('Заполните адрес');
            return;
        }
        if (!phoneInput.val()) {
            alert('Заполните телефон');
            return;
        }
        $.ajax( {
            method: 'GET',
            url: 'https://testologia.ru/test-cookie?name=' + productInput.value,
            xhrFields: {
                withCredentials: true
            }
        })
    });

    if (!localStorage.getItem('cookieAccepted')) {
        $('.cookie').show();
    }

    $('.cookie-accept').click(function () {
        $('.cookie').hide();
        localStorage.setItem('cookieAccepted', '1');
    });

    let cookie = {
        set: (name, value, options) => {
            if (!name || !value) {
                return null;
            }

            let string = name + '=' + value;
            if (options) {
                string += ';' + options;
            }

            document.cookie = string;
            return cookie;
        },
        get: (name) => {
            const value = '; ' + document.cookie;
            const parts = value.split(`; ${name}=`);
            if (parts.length === 2)
                return parts.pop().split(';').shift();
        },
        delete: (name) => {
            document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:001 GMT';
        }
    }
});