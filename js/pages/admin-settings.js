
document.addEventListener("DOMContentLoaded", function () {
    const adminSession = JSON.parse(
        sessionStorage.getItem("teacherUpCurrentAdmin") || "null"
    );

    if (!adminSession || adminSession.role !== "admin") {
        window.location.href = "admin-login.html";
        return;
    }

    const settingsForm = document.getElementById("commissionSettingsForm");
    const commissionInput = document.getElementById("commissionRate");
    const currentRate = document.getElementById("currentRate");
    const exampleCommission = document.getElementById("exampleCommission");
    const exampleEarnings = document.getElementById("exampleEarnings");
    const settingsMessage = document.getElementById("settingsMessage");
    const resetButton = document.getElementById("resetSettings");
    const logoutButton = document.getElementById("adminLogout");

    const DEFAULT_RATE = 10;

    function getCurrentRate() {
        return window.TeacherUpConfig
            ? window.TeacherUpConfig.getCommissionRate() * 100
            : DEFAULT_RATE;
    }

    function showMessage(message, type) {
        settingsMessage.textContent = message;
        settingsMessage.className = `settings-message ${type}`;
    }

    function updateExample() {
        const rate = Number(commissionInput.value);

        if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
            exampleCommission.textContent = "Invalid Rate";
            exampleEarnings.textContent = "Invalid Rate";
            return;
        }

        const commission = Number(rate.toFixed(2));
        const earnings = Number((100 - commission).toFixed(2));

        exampleCommission.textContent = `${commission} EGP`;
        exampleEarnings.textContent = `${earnings} EGP`;
    }

    function loadSettings() {
        const rate = getCurrentRate();

        commissionInput.value = Number(rate.toFixed(2));
        currentRate.textContent = `${Number(rate.toFixed(2))}%`;

        updateExample();
    }

    settingsForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const newRate = Number(commissionInput.value);

        if (
            commissionInput.value.trim() === "" ||
            !Number.isFinite(newRate) ||
            newRate < 0 ||
            newRate > 100
        ) {
            showMessage(
                "Please enter a valid commission rate between 0 and 100.",
                "error"
            );
            return;
        }

        localStorage.setItem(
            "teacherUpCommissionRate",
            String(newRate)
        );

        currentRate.textContent = `${Number(newRate.toFixed(2))}%`;

        showMessage(
            "Commission settings saved successfully!",
            "success"
        );

        updateExample();
    });

    commissionInput.addEventListener("input", function () {
        updateExample();
        settingsMessage.className = "settings-message";
        settingsMessage.textContent = "";
    });

    resetButton.addEventListener("click", function () {
        const confirmed = confirm(
            "Are you sure you want to reset the commission rate to 10%?"
        );

        if (!confirmed) {
            return;
        }

        localStorage.removeItem("teacherUpCommissionRate");

        loadSettings();

        showMessage(
            "Commission rate has been reset to the default 10%.",
            "success"
        );
    });

    logoutButton.addEventListener("click", function () {
        const confirmed = confirm("Are you sure you want to logout?");

        if (confirmed) {
            sessionStorage.removeItem("teacherUpCurrentAdmin");
            window.location.href = "admin-login.html";
        }
    });

    loadSettings();
});
