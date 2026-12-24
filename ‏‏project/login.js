// الوصول إلى نموذج تسجيل الدخول

const loginForm = document.getElementById("loginForm");

// الوصول إلى حقل البريد الإلكتروني

const emailInput = document.getElementById("email");

// الوصول إلى حقل كلمة المرور

const passwordInput = document.getElementById("password");

// الوصول إلى رسالة الخطأ

const errorMessage = document.getElementById("errorMessage");


// تنفيذ الأوامر عند إرسال النموذج

loginForm.addEventListener("submit", function(event) {

    // منع إعادة تحميل الصفحة

    event.preventDefault();

    // الحصول على البيانات المدخلة

    const email = emailInput.value.trim();

    const password = passwordInput.value;

    // إخفاء رسالة الخطأ السابقة

    errorMessage.hidden = true;

    // التحقق من الحقول الفارغة

    if (email === "" || password === "") {

        errorMessage.textContent =
            "يرجى تعبئة جميع الحقول";

        errorMessage.hidden = false;

        return;

    }

    // التحقق من طول كلمة المرور

    if (password.length < 6) {

        errorMessage.textContent =
            "كلمة المرور يجب ألا تقل عن 6 أحرف";

        errorMessage.hidden = false;

        return;

    }

    // نجاح التحقق من المدخلات

    // حفظ حالة تسجيل الدخول
sessionStorage.setItem("isLoggedIn", "true");

// الانتقال إلى لوحة التحكم
window.location.href = "dashboard.html";
});