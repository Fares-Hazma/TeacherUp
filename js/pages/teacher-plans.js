
document.addEventListener("DOMContentLoaded", function () {
    const teacher = JSON.parse(
        localStorage.getItem("teacherUpCurrentTeacher")
    );

    if (!teacher) {
        window.location.href = "login.html";
        return;
    }

    const planNames = {
        free: "Free Plan",
        pro: "Pro Plan",
        premium: "Premium Plan"
    };

    const currentPlanElement = document.getElementById("currentPlanName");
    const buttons = document.querySelectorAll("[data-select-plan]");
    const cards = document.querySelectorAll("[data-plan]");

    const registeredTeachers = JSON.parse(
        localStorage.getItem("teacherUpTeacherAccounts") || "[]"
    );

    const isRegistered = registeredTeachers.some(function (item) {
        return String(item.id) === String(teacher.id) &&
            item.email === teacher.email;
    });

    let demoPlans = JSON.parse(
        localStorage.getItem("teacherUpDemoTeacherPlans") || "{}"
    );

    let currentPlan = isRegistered
        ? teacher.plan || "free"
        : demoPlans[String(teacher.id)] || teacher.plan || "free";

    function updatePlans() {
        currentPlanElement.textContent = planNames[currentPlan];

        cards.forEach(function (card) {
            const plan = card.dataset.plan;
            const button = card.querySelector("[data-select-plan]");

            card.classList.toggle("active-plan", plan === currentPlan);

            if (plan === currentPlan) {
                button.textContent = "Current Plan";
                button.disabled = true;
            } else {
                button.disabled = false;

                const buttonNames = {
                    free: "Choose Free",
                    pro: "Choose Pro",
                    premium: "Choose Premium"
                };

                button.textContent = buttonNames[plan];
            }
        });
    }

    function saveTeacherPlan() {
        teacher.plan = currentPlan;

        localStorage.setItem(
            "teacherUpCurrentTeacher",
            JSON.stringify(teacher)
        );

        if (isRegistered) {
            const updatedTeachers = JSON.parse(
                localStorage.getItem("teacherUpTeacherAccounts") || "[]"
            );

            const teacherIndex = updatedTeachers.findIndex(function (item) {
                return String(item.id) === String(teacher.id) &&
                    item.email === teacher.email;
            });

            if (teacherIndex !== -1) {
                updatedTeachers[teacherIndex].plan = currentPlan;

                localStorage.setItem(
                    "teacherUpTeacherAccounts",
                    JSON.stringify(updatedTeachers)
                );
            }
        } else {
            demoPlans[String(teacher.id)] = currentPlan;

            localStorage.setItem(
                "teacherUpDemoTeacherPlans",
                JSON.stringify(demoPlans)
            );
        }
    }

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedPlan = button.dataset.selectPlan;

            if (!planNames[selectedPlan] || selectedPlan === currentPlan) {
                return;
            }

            const confirmed = confirm(
                "Are you sure you want to switch to the " +
                planNames[selectedPlan] + "?"
            );

            if (!confirmed) {
                return;
            }

            currentPlan = selectedPlan;

            saveTeacherPlan();
            updatePlans();

            alert("Your plan has been updated successfully.");
        });
    });

    updatePlans();

    const logoutButton = document.getElementById("logoutBtn");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("teacherUpCurrentTeacher");
            window.location.href = "login.html";
        });
    }
});
