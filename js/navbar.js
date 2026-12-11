
$(document).ready(function () {

    function updateNavbar() {
        const student = JSON.parse(
            localStorage.getItem('teacherUpCurrentStudent') || 'null'
        );

        const teacher = JSON.parse(
            localStorage.getItem('teacherUpCurrentTeacher') || 'null'
        );

        const isHomePage = window.location.pathname.endsWith('/index.html') ||
            window.location.pathname.endsWith('/');

        const prefix = isHomePage ? 'pages/' : '';
        const navbar = $('.navbar-nav');
        const actions = $('.navbar-actions');
        const currentPage = window.location.pathname.split('/').pop();

        const isStudentRegisterPage = currentPage === 'student-register.html';

        navbar.find('.account-nav-item').remove();
        actions.find('.account-nav-item').remove();

        const isLoggedIn = student || teacher;

        if (isLoggedIn) {
            actions.find('.guest-nav-item').remove();

            let accountLinks = '';

            if (student) {
                accountLinks = `
                    <li class="nav-item account-nav-item">
                        <a class="nav-link ${currentPage === 'student-requests.html' ? 'active' : ''}"
                           href="${prefix}student-requests.html">
                            My Requests
                        </a>
                    </li>

                    <li class="nav-item account-nav-item">
                        <a class="nav-link ${currentPage === 'notifications.html' ? 'active' : ''}"
                           href="${prefix}notifications.html">
                            Notifications
                        </a>
                    </li>

                    <li class="nav-item account-nav-item">
                        <a class="nav-link ${currentPage === 'student-dashboard.html' ? 'active' : ''}"
                           href="${prefix}student-dashboard.html">
                            Dashboard
                        </a>
                    </li>
                `;
            } else if (teacher) {
                accountLinks = `
                    <li class="nav-item account-nav-item">
                        <a class="nav-link ${currentPage === 'teacher-plans.html' ? 'active' : ''}"
                           href="${prefix}teacher-plans.html">
                            Plans
                        </a>
                    </li>

                    <li class="nav-item account-nav-item">
                        <a class="nav-link ${currentPage === 'notifications.html' ? 'active' : ''}"
                           href="${prefix}notifications.html">
                            Notifications
                        </a>
                    </li>

                    <li class="nav-item account-nav-item">
                        <a class="nav-link ${currentPage === 'teacher-dashboard.html' ? 'active' : ''}"
                           href="${prefix}teacher-dashboard.html">
                            Dashboard
                        </a>
                    </li>
                `;
            }

            if (navbar.length && accountLinks) {
                navbar.append(accountLinks);
            }

            if (actions.length) {
                actions.append(`
                    <button class="btn btn-outline-custom account-nav-item navbar-logout-btn"
                            type="button">
                        Logout
                    </button>
                `);
            }

        } else {
            if (isStudentRegisterPage) {
                actions.find('.guest-nav-item').remove();
            } else if (actions.length && !actions.find('.guest-nav-item').length) {
                actions.append(`
                    <a href="${prefix}login.html"
                       class="btn-outline-custom guest-nav-item">
                        Login
                    </a>

                    <a href="${prefix}student-register.html"
                       class="btn-primary-custom guest-nav-item">
                        Join Now
                    </a>
                `);
            }
        }
    }

    updateNavbar();

    $('.navbar-nav, .navbar-actions').on('click', '.nav-link', function () {
        $('.navbar-nav .nav-link').removeClass('active');
        $(this).addClass('active');

        if ($('.navbar-collapse').hasClass('show')) {
            $('.navbar-toggler').click();
        }
    });

    $('body').on('click', '.navbar-logout-btn', function () {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('teacherUpCurrentStudent');
            localStorage.removeItem('teacherUpCurrentTeacher');

            window.location.href = window.location.pathname.includes('/pages/')
                ? 'login.html'
                : 'pages/login.html';
        }
    });

    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

});
