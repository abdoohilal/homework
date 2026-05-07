$(document).ready(function () {
 
    // ====== Navigation Toggle (Mobile) ======
    $('#navToggle').click(function () {
        $('#navLinks').toggleClass('open');
        $(this).toggleClass('active');
    });
 
    // ====== Modal - عرض تفاصيل الوجبة ======
    $('.btn-details').click(function () {
        const $btn = $(this);
        $('#modalName').text($btn.data('name'));
        $('#modalImage').attr('src', $btn.data('image'));
        $('#modalKitchen').text('🍳 ' + $btn.data('kitchen'));
        $('#modalCategory').text('🏷️ ' + $btn.data('category'));
        $('#modalIngredients').html('<strong>المكونات:</strong> ' + $btn.data('ingredients'));
        $('#modalPrice').text($btn.data('price'));
        $('#mealModal').fadeIn(300);
        $('body').css('overflow', 'hidden');
    });
 
    $('#modalClose, #mealModal').click(function (e) {
        if (e.target === this) {
            $('#mealModal').fadeOut(250);
            $('body').css('overflow', '');
        }
    });
 
    // ESC key to close modal
    $(document).keydown(function (e) {
        if (e.key === 'Escape') {
            $('#mealModal').fadeOut(250);
            $('body').css('overflow', '');
        }
    });
 
    // ====== تحديث عداد الوجبات المختارة ======
    function updateSelectionCount() {
        const count = $('.select-meal:checked').length;
        if (count > 0) {
            $('#selectedCount').text(count + ' وجبة مختارة');
            $('#orderBar').addClass('has-selection');
        } else {
            $('#selectedCount').text('0 وجبة مختارة');
            $('#orderBar').removeClass('has-selection');
        }
        // Highlight selected cards
        $('.select-meal').each(function () {
            if ($(this).is(':checked')) {
                $(this).closest('.meal-card').addClass('selected');
            } else {
                $(this).closest('.meal-card').removeClass('selected');
            }
        });
    }
 
    $('.select-meal').change(updateSelectionCount);
 
    // ====== زر المتابعة ======
    $('#continueBtn').click(function () {
        const selectedCount = $('.select-meal:checked').length;
        if (selectedCount > 0) {
            $('#customerFormContainer').slideDown(500);
            $('html, body').animate({
                scrollTop: $('#customerFormContainer').offset().top - 80
            }, 800);
        } else {
            showToast('⚠️ الرجاء اختيار وجبة واحدة على الأقل قبل المتابعة');
        }
    });
 
    // ====== Toast Notification ======
    function showToast(message) {
        const toast = $('<div class="toast-msg"></div>').text(message);
        $('body').append(toast);
        setTimeout(() => toast.addClass('show'), 50);
        setTimeout(() => {
            toast.removeClass('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
 
    // ====== التحقق من المدخلات وإرسال الطلب ======
    $('#submitBtn').click(function () {
 
        let fullName     = $('#fullName').val().trim();
        let nationalId   = $('#nationalId').val().trim();
        let birthDate    = $('#birthDate').val().trim();
        let mobileNumber = $('#mobileNumber').val().trim();
        let emailAddress = $('#emailAddress').val().trim();
 
        let nameRegex       = /^[\u0621-\u064A\s]+$/;
        let nationalIdRegex = /^(0[1-9]|1[0-4])[0-9]{9}$/;
        let dateRegex       = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[012])-(19|20)\d\d$/;
        let mobileRegex     = /^09[345689][0-9]{7}$/;
        let emailRegex      = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
        if (fullName !== '' && !nameRegex.test(fullName)) {
            showToast('❌ يجب أن يحتوي الاسم على أحرف عربية فقط');
            $('#fullName').focus();
            return;
        }
        if (nationalId === '') {
            showToast('❌ الرقم الوطني حقل إجباري');
            $('#nationalId').focus();
            return;
        }
        if (!nationalIdRegex.test(nationalId)) {
            showToast('❌ الرقم الوطني يجب أن يكون 11 خانة ويبدأ برمز محافظة صحيح (01-14)');
            $('#nationalId').focus();
            return;
        }
        if (birthDate !== '' && !dateRegex.test(birthDate)) {
            showToast('❌ صيغة تاريخ الولادة غير صحيحة. المطلوب: dd-mm-yyyy');
            $('#birthDate').focus();
            return;
        }
        if (mobileNumber !== '' && !mobileRegex.test(mobileNumber)) {
            showToast('❌ رقم الموبايل غير صحيح (Syriatel/MTN)');
            $('#mobileNumber').focus();
            return;
        }
        if (emailAddress !== '' && !emailRegex.test(emailAddress)) {
            showToast('❌ صيغة البريد الإلكتروني غير صحيحة');
            $('#emailAddress').focus();
            return;
        }
 
        // حساب الفاتورة
        let totalAmount = 0;
        let selectedMealsDetails = '';
 
        $('.select-meal:checked').each(function () {
            let mealPrice = parseInt($(this).val());
            let mealName  = $(this).data('name');
            totalAmount += mealPrice;
            selectedMealsDetails += '• ' + mealName + ' — ' + mealPrice.toLocaleString('ar-SY') + ' ل.س\n';
        });
 
        let taxAmount   = totalAmount * 0.05;
        let finalAmount = totalAmount - taxAmount;
 
        let finalMessage = '✅ تم إرسال الطلب بنجاح!\n\n';
        finalMessage += '══════════════════\n';
        finalMessage += '📋 الوجبات المختارة:\n';
        finalMessage += selectedMealsDetails + '\n';
        finalMessage += '══════════════════\n';
        finalMessage += '💰 الإجمالي قبل الحسم: ' + totalAmount.toLocaleString('ar-SY') + ' ل.س\n';
        finalMessage += '🏷️ الحسم (5%): ' + taxAmount.toLocaleString('ar-SY') + ' ل.س\n';
        finalMessage += '✅ المبلغ النهائي: ' + finalAmount.toLocaleString('ar-SY') + ' ل.س\n';
        finalMessage += '══════════════════\n';
        finalMessage += 'شكراً لثقتكم! سيتم التواصل معكم قريباً 🙏';
 
        alert(finalMessage);
    });
 
});