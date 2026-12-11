
(function () {
    const path = window.location.pathname;

    const student = JSON.parse(
        localStorage.getItem('teacherUpCurrentStudent') || 'null'
    );

    const teacher = JSON.parse(
        localStorage.getItem('teacherUpCurrentTeacher') || 'null'
    );

    if (path.endsWith('/teacher-dashboard.html') ||
        path.endsWith('/teacher-edit-profile.html')) {

        if (!teacher) {
            window.location.href = 'login.html';
            return;
        }

        if (student) {
            localStorage.removeItem('teacherUpCurrentStudent');
        }
    }

    if (path.endsWith('/student-dashboard.html') ||
        path.endsWith('/edit-profile.html') ||
        path.endsWith('/saved-teachers.html')) {

        if (!student) {
            window.location.href = 'login.html';
            return;
        }

        if (teacher) {
            localStorage.removeItem('teacherUpCurrentTeacher');
        }
    }

    if (path.endsWith('/notifications.html')) {
        if (!student && !teacher) {
            window.location.href = 'login.html';
            return;
        }
    }
})();
