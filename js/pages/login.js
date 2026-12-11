
$(document).ready(function () {
    const rememberedEmail = localStorage.getItem("teacherUpRememberedEmail");

    if (rememberedEmail) {
        $("#loginEmail").val(rememberedEmail);
        $("#rememberMe").prop("checked", true);
    }

    $(".toggle-password").on("click", function () {
        const input = $("#loginPassword");
        const icon = $(this).find("i");

        if (input.attr("type") === "password") {
            input.attr("type", "text");
            icon.removeClass("fa-eye").addClass("fa-eye-slash");
        } else {
            input.attr("type", "password");
            icon.removeClass("fa-eye-slash").addClass("fa-eye");
        }
    });

    $("#loginForm").on("submit", async function (e) {
        e.preventDefault();

        const email = $("#loginEmail").val().trim().toLowerCase();
        const password = $("#loginPassword").val();

        const students = JSON.parse(
            localStorage.getItem("teacherUpStudents") || "[]"
        );

        const registeredTeachers = JSON.parse(
            localStorage.getItem("teacherUpTeacherAccounts") || "[]"
        );

        const student = students.find(function (user) {
            return user.email?.toLowerCase() === email;
        });

        const registeredTeacher = registeredTeachers.find(function (user) {
            return user.email?.toLowerCase() === email;
        });

        const demoCredential = demoTeacherAccounts.find(function (user) {
            return user.email.toLowerCase() === email;
        });

        const demoTeacher = demoCredential
            ? teachers.find(function (teacher) {
                return String(teacher.id) === String(demoCredential.id) &&
                    !teacher.isRegistered;
            })
            : null;

        if (demoCredential && !demoTeacher) {
            showMessage("Demo teacher data could not be loaded.", false);
            return;
        }

        const isTeacher = Boolean(demoTeacher || registeredTeacher);

        if (!student && !isTeacher) {
            showMessage("Account not found. Please register first.", false);
            return;
        }

        if (demoTeacher) {
            if (password !== demoCredential.password) {
                showMessage("Incorrect email or password.", false);
                return;
            }
        } else {
            const account = isTeacher ? registeredTeacher : student;

            if (!account.passwordHash) {
                showMessage("Account password is not available.", false);
                return;
            }

            const passwordHash = await hashPassword(password);

            if (passwordHash !== account.passwordHash) {
                showMessage("Incorrect email or password.", false);
                return;
            }
        }

        if ($("#rememberMe").is(":checked")) {
            localStorage.setItem("teacherUpRememberedEmail", email);
        } else {
            localStorage.removeItem("teacherUpRememberedEmail");
        }

        if (isTeacher) {
            localStorage.removeItem("teacherUpCurrentStudent");

            const teacherAccount = demoTeacher
                ? {
                    ...demoTeacher,
                    email: demoCredential.email,
                    isDemo: true
                }
                : registeredTeacher;

            localStorage.setItem(
                "teacherUpCurrentTeacher",
                JSON.stringify(teacherAccount)
            );
        } else {
            localStorage.removeItem("teacherUpCurrentTeacher");

            localStorage.setItem(
                "teacherUpCurrentStudent",
                JSON.stringify(student)
            );
        }

        showMessage("Login successful! Redirecting...", true);

        setTimeout(function () {
            window.location.href = isTeacher
                ? "teacher-dashboard.html"
                : "student-dashboard.html";
        }, 800);
    });

    $("#forgotPasswordLink").on("click", function (e) {
        e.preventDefault();
        showMessage("Password recovery is not available in this demo.", false);
    });

    async function hashPassword(password) {
        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest("SHA-256", data);

        return Array.from(new Uint8Array(hash))
            .map(function (byte) {
                return byte.toString(16).padStart(2, "0");
            })
            .join("");
    }

    function showMessage(text, success) {
        const message = $("#loginMessage");

        message.text(text);
        message.removeClass("login-message-error login-message-success");

        message.addClass(
            success ? "login-message-success" : "login-message-error"
        );
    }
});
