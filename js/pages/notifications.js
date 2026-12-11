
$(document).ready(function () {
    const student = JSON.parse(
        localStorage.getItem("teacherUpCurrentStudent") || "null"
    );

    const teacher = JSON.parse(
        localStorage.getItem("teacherUpCurrentTeacher") || "null"
    );

    const account = student || teacher;

    if (!account) {
        window.location.href = "login.html";
        return;
    }

    const accountType = student ? "student" : "teacher";
    const storageKey = `teacherUpNotifications_${accountType}_${account.id}`;

    function getNotifications() {
        try {
            const data = JSON.parse(
                localStorage.getItem(storageKey) || "[]"
            );

            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    }

    function saveNotifications() {
        localStorage.setItem(
            storageKey,
            JSON.stringify(notifications)
        );
    }

    function refreshBadge() {
        if (typeof updateNotificationBadge === "function") {
            updateNotificationBadge();
        }
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function getIconClass(icon) {
        const iconValue = String(icon || "fa-bell");

        return iconValue.includes("fa-solid") ||
            iconValue.includes("fa-regular") ||
            iconValue.includes("fa-brands")
            ? iconValue
            : `fa-solid ${iconValue}`;
    }

    function formatDate(dateValue) {
        if (!dateValue) {
            return "Recently";
        }

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return "Recently";
        }

        return date.toLocaleString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    let notifications;

    if (localStorage.getItem(storageKey) === null) {
        notifications = [
            {
                id: Date.now(),
                title: "Welcome to TeacherUp!",
                message: "Your account is ready. Start exploring TeacherUp features.",
                icon: "fa-bell",
                date: new Date().toISOString(),
                read: false
            },
            {
                id: Date.now() + 1,
                title: "Complete Your Profile",
                message: "Add more information to your profile to improve your experience.",
                icon: "fa-user",
                date: new Date().toISOString(),
                read: false
            }
        ];

        saveNotifications();
    } else {
        notifications = getNotifications();
    }

    function renderNotifications(filter = "all") {
        const list = $("#notificationsList");

        list.empty();

        const filteredNotifications = notifications.filter(function (notification) {
            return filter === "all" || !notification.read;
        });

        if (filteredNotifications.length === 0) {
            $("#emptyNotifications").show();
            list.hide();
            return;
        }

        $("#emptyNotifications").hide();
        list.show();

        filteredNotifications.forEach(function (notification) {
            const date = formatDate(notification.date);
            const iconClass = getIconClass(notification.icon);

            list.append(`
                <div class="notification-item ${notification.read ? "" : "unread"}"
                     data-id="${escapeHTML(notification.id)}">

                    <div class="notification-icon">
                        <i class="${escapeHTML(iconClass)}"></i>
                    </div>

                    <div class="notification-content">
                        <h4>${escapeHTML(notification.title)}</h4>
                        <p>${escapeHTML(notification.message)}</p>
                        <span>${escapeHTML(date)}</span>
                    </div>

                    <div class="notification-actions">
                        ${notification.read ? "" : '<span class="notification-dot"></span>'}

                        <button class="delete-notification-btn"
                                type="button"
                                data-id="${escapeHTML(notification.id)}"
                                title="Delete Notification">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>

                </div>
            `);
        });
    }

    function getActiveFilter() {
        return $(".notification-tab.active").data("filter") || "all";
    }

    $(".notification-tab").on("click", function () {
        $(".notification-tab").removeClass("active");
        $(this).addClass("active");

        renderNotifications($(this).data("filter"));
    });

    $("#markAllRead").on("click", function () {
        notifications = notifications.map(function (notification) {
            return {
                ...notification,
                read: true
            };
        });

        saveNotifications();
        refreshBadge();
        renderNotifications(getActiveFilter());
    });

    $("#notificationsList").on(
        "click",
        ".notification-item",
        function (event) {
            if ($(event.target).closest(".delete-notification-btn").length) {
                return;
            }

            const id = String($(this).attr("data-id"));

            notifications = notifications.map(function (notification) {
                return String(notification.id) === id
                    ? { ...notification, read: true }
                    : notification;
            });

            saveNotifications();
            refreshBadge();
            renderNotifications(getActiveFilter());
        }
    );

    $("#notificationsList").on(
        "click",
        ".delete-notification-btn",
        function (event) {
            event.stopPropagation();

            if (!confirm("Are you sure you want to delete this notification?")) {
                return;
            }

            const id = String($(this).attr("data-id"));

            notifications = notifications.filter(function (notification) {
                return String(notification.id) !== id;
            });

            saveNotifications();
            refreshBadge();
            renderNotifications(getActiveFilter());
        }
    );

    renderNotifications();
    refreshBadge();
});
