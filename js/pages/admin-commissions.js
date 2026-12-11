
document.addEventListener("DOMContentLoaded", function () {
    const adminSession = JSON.parse(
        sessionStorage.getItem("teacherUpCurrentAdmin") || "null"
    );

    if (!adminSession || adminSession.role !== "admin") {
        window.location.href = "admin-login.html";
        return;
    }

    const totalCommission = document.getElementById("totalCommission");
    const completedLessons = document.getElementById("completedLessons");
    const teacherEarnings = document.getElementById("teacherEarnings");
    const totalRevenue = document.getElementById("totalRevenue");
    const recordsBody = document.getElementById("commissionRecordsBody");
    const emptyCommissions = document.getElementById("emptyCommissions");
    const refreshButton = document.getElementById("refreshCommissions");
    const logoutButton = document.getElementById("adminLogout");

    logoutButton.addEventListener("click", function () {
        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {
            sessionStorage.removeItem("teacherUpCurrentAdmin");
            window.location.href = "admin-login.html";
        }
    });

    function formatMoney(amount) {
        return Number(amount || 0).toLocaleString("en-US", {
            maximumFractionDigits: 2
        }) + " EGP";
    }

    function getRecords() {
        try {
            return JSON.parse(
                localStorage.getItem("teacherUpCommissionRecords") || "[]"
            );
        } catch (error) {
            return [];
        }
    }

    function renderDashboard() {
        const records = getRecords();

        let commissionTotal = 0;
        let earningsTotal = 0;
        let revenueTotal = 0;

        records.forEach(function (record) {
            const details = record.commissionDetails || {};

            const price = Number(
                details.lessonPrice ?? record.lessonPrice ?? record.price ?? 0
            );

            const commission = Number(
                details.commissionAmount ?? record.commissionAmount ?? 0
            );

            const earnings = Number(
                details.teacherEarnings ?? record.teacherEarnings ?? 0
            );

            revenueTotal += price;
            commissionTotal += commission;
            earningsTotal += earnings;
        });

        totalCommission.textContent = formatMoney(commissionTotal);
        completedLessons.textContent = records.length;
        teacherEarnings.textContent = formatMoney(earningsTotal);
        totalRevenue.textContent = formatMoney(revenueTotal);

        recordsBody.innerHTML = "";

        if (records.length === 0) {
            emptyCommissions.hidden = false;
            recordsBody.closest(".table-responsive").hidden = true;
            return;
        }

        emptyCommissions.hidden = true;
        recordsBody.closest(".table-responsive").hidden = false;

        records.forEach(function (record) {
            const details = record.commissionDetails || {};

            const price = Number(
                details.lessonPrice ?? record.lessonPrice ?? record.price ?? 0
            );

            const commission = Number(
                details.commissionAmount ?? record.commissionAmount ?? 0
            );

            const earnings = Number(
                details.teacherEarnings ?? record.teacherEarnings ?? 0
            );

            const teacherName = record.teacherName || "Teacher";
            const requestId = record.requestId || record.id || "N/A";

            const completedAt = record.completedAt
                ? new Date(record.completedAt).toLocaleString()
                : "N/A";

            const row = document.createElement("tr");

            const values = [
                requestId,
                teacherName,
                formatMoney(price),
                formatMoney(commission),
                formatMoney(earnings),
                completedAt
            ];

            values.forEach(function (value, index) {
                const cell = document.createElement("td");
                cell.textContent = value;

                if (index === 3) {
                    cell.classList.add("commission-amount");
                }

                if (index === 4) {
                    cell.classList.add("teacher-amount");
                }

                row.appendChild(cell);
            });

            recordsBody.appendChild(row);
        });
    }

    refreshButton.addEventListener("click", renderDashboard);

    window.addEventListener("storage", function (event) {
        if (event.key === "teacherUpCommissionRecords") {
            renderDashboard();
        }
    });

    renderDashboard();
});
