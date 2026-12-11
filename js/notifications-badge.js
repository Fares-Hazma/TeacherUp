
function updateNotificationBadge() {
    const student = JSON.parse(
        localStorage.getItem("teacherUpCurrentStudent") || "null"
    );

    const teacher = JSON.parse(
        localStorage.getItem("teacherUpCurrentTeacher") || "null"
    );

    const account = student || teacher;
    const badge = document.getElementById("notificationCount");

    if (!badge) return;

    if (!account) {
        badge.style.display = "none";
        return;
    }

    const accountType = student ? "student" : "teacher";
    const storageKey = `teacherUpNotifications_${accountType}_${account.id}`;

    let notifications = [];

    try {
        notifications = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        if (!Array.isArray(notifications)) {
            notifications = [];
        }
    } catch {
        notifications = [];
    }

    const unreadCount = notifications.filter(function (notification) {
        return !notification.read;
    }).length;

    badge.textContent = unreadCount > 99 ? "99+" : unreadCount;
    badge.style.display = unreadCount > 0 ? "inline-flex" : "none";
}

document.addEventListener("DOMContentLoaded", function () {
    updateNotificationBadge();
});

window.addEventListener("storage", function (event) {
    if (
        event.key &&
        event.key.startsWith("teacherUpNotifications_")
    ) {
        updateNotificationBadge();
    }

    if (
        event.key === "teacherUpCurrentStudent" ||
        event.key === "teacherUpCurrentTeacher"
    ) {
        updateNotificationBadge();
    }
});

window.addEventListener("focus", function () {
    updateNotificationBadge();
});
