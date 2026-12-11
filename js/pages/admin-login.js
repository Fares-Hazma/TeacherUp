
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("adminLoginForm");
    const emailInput = document.getElementById("adminEmail");
    const passwordInput = document.getElementById("adminPassword");
    const errorMessage = document.getElementById("adminLoginError");

    const ADMIN_EMAIL = "admin@teacherup.com";
    const ADMIN_PASSWORD = "Admin@123";

    const currentAdmin = JSON.parse(
        sessionStorage.getItem("teacherUpCurrentAdmin") || "null"
    );

    if (currentAdmin && currentAdmin.role === "admin") {
        window.location.href = "admin-commissions.html";
        return;
    }

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            sessionStorage.setItem(
                "teacherUpCurrentAdmin",
                JSON.stringify({
                    email: ADMIN_EMAIL,
                    role: "admin",
                    loginAt: new Date().toISOString()
                })
            );

            window.location.href = "admin-commissions.html";
        } else {
            errorMessage.textContent = "Invalid email or password.";
            errorMessage.hidden = false;
            passwordInput.value = "";
        }
    });
});
