// إنشاء حساب جديد

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();

        const email = document.getElementById("email").value.trim().toLowerCase();

        const password = document.getElementById("password").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("message");

        if (password.length < 6) {

            message.textContent = "كلمة المرور يجب أن تكون 6 أحرف على الأقل.";

            return;

        }

        if (password !== confirmPassword) {

            message.textContent = "كلمتا المرور غير متطابقتين.";

            return;

        }

        let users = JSON.parse(localStorage.getItem("salonUsers")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {

            message.textContent = "هذا البريد مسجل مسبقاً، سجلي الدخول.";

            return;

        }

        const newUser = {

            username: username,

            email: email,

            password: password

        };

        users.push(newUser);

        localStorage.setItem("salonUsers", JSON.stringify(users));

        localStorage.setItem("currentUser", JSON.stringify({

            username: username,

            email: email

        }));

        alert("تم إنشاء حسابك بنجاح! أهلاً بكِ في Classic Salon");

        window.location.href = "services.html";

    });

}

// تسجيل الدخول

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();

        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("message");

        let users = JSON.parse(localStorage.getItem("salonUsers")) || [];

        const user = users.find(function(u) {

            return u.email === email && u.password === password;

        });

        if (user) {

            localStorage.setItem("currentUser", JSON.stringify({

                username: user.username,

                email: user.email

            }));

            alert("تم تسجيل الدخول بنجاح! أهلاً بكِ " + user.username);

            window.location.href = "services.html";

        } else {

            message.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";

        }

    });

}

// حجز الخدمات

function book(serviceName) {

    const currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {

        alert("يجب تسجيل الدخول أولاً لحجز الخدمة.");

        window.location.href = "login.html";

        return;

    }

    alert("تم استلام طلب حجز خدمة " + serviceName +

          ". سنتواصل معك لتأكيد الموعد.");

}

// تسجيل الخروج

function logout() {

    localStorage.removeItem("currentUser");

    alert("تم تسجيل الخروج بنجاح.");

    window.location.href = "index.html";

}