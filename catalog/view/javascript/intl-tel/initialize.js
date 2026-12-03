function init_telInput() {
    telInput = document.querySelector('input[intl-tel]');
    if (telInput && !telInput.parentElement.classList.contains('intl-tel-input')) {
        iti = window.intlTelInput(telInput, {
            autoPlaceholder: "aggressive",
            initialCountry: 'sa',
            excludeCountries: ['il'],
            onlyCountries: ["sa", "ae", "om", "bh", "kw", "qa", "eg"],
            formatOnDisplay: false,
            utilsScript: "catalog/view/javascript/intl-tel/utils.js"
        });
        $(telInput).on('keydown input change blur', function () {
            $(this).val(toEnglishDigits($(this).val()));
            hiddenInput = $('[name="' + telInput.getAttribute('intl-tel') + '"]');
            if (iti.isValidNumber()) {
                $(hiddenInput).val(iti.getNumber());
                $(hiddenInput).trigger('change');
            } else {
                $(hiddenInput).val('');
            }
        });

        $(telInput).on('input', function(e) {
            console.log(e)
        });
    }
}
$(document).ready(function() {
    init_telInput();
});

$(document).ajaxComplete(function() {
    init_telInput();
});

function toEnglishDigits(str) {
    // convert arabic indic digits [٠١٢٣٤٥٦٧٨٩]
    e = '٠'.charCodeAt(0);
    str = str.replace(/[٠-٩]/g, function(t) {
        return t.charCodeAt(0) - e;
    });
    return str;
}