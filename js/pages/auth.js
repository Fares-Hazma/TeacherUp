$(document).ready(function () {
    $('.toggle-password').on('click', function () {
        const input = $(this).siblings('input');
        const icon = $(this).find('i');

        if (input.attr('type') === 'password') {
            input.attr('type', 'text');
            icon.removeClass('fa-eye').addClass('fa-eye-slash');
        } else {
            input.attr('type', 'password');
            icon.removeClass('fa-eye-slash').addClass('fa-eye');
        }
    });

    $('#studentRegisterForm').on('submit', async function (e) {
        e.preventDefault();

        const name = $('#studentName').val().trim();
        const email = $('#studentEmail').val().trim().toLowerCase();
        const phone = $('#studentPhone').val().trim();
        const grade = $('#studentGrade').val();
        const password = $('#studentPassword').val();
        const confirmPassword = $('#studentConfirmPassword').val();
        const terms = $('#studentTerms').is(':checked');

        if (name.length < 3) {
            showMessage('Please enter your full name.', false);
            return;
        }

        if (!email) {
            showMessage('Please enter your email.', false);
            return;
        }

        if (password.length < 8) {
            showMessage('Password must be at least 8 characters.', false);
            return;
        }

        if (password !== confirmPassword) {
            showMessage('Passwords do not match.', false);
            return;
        }

        if (!terms) {
            showMessage('Please agree to the Terms of Service.', false);
            return;
        }

        const students = JSON.parse(
            localStorage.getItem('teacherUpStudents') || '[]'
        );

        if (students.some(student => student.email === email)) {
            showMessage('This email is already registered.', false);
            return;
        }

        const passwordHash = await hashPassword(password);

        const student = {
            id: Date.now(),
            name,
            email,
            phone,
            grade,
            passwordHash,
            createdAt: new Date().toISOString()
        };

        students.push(student);

        localStorage.setItem(
            'teacherUpStudents',
            JSON.stringify(students)
        );

        localStorage.setItem(
            'teacherUpCurrentStudent',
            JSON.stringify(student)
        );

        showMessage('Account created successfully!', true);

        setTimeout(function () {
            window.location.href = 'student-dashboard.html';
        }, 1000);
    });

    async function hashPassword(password) {
        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest('SHA-256', data);

        return Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, '0'))
            .join('');
    }

    function showMessage(text, success) {
        const message = $('#registerMessage');

        message.text(text);
        message.removeClass('auth-message-success auth-message-error');

        message.addClass(
            success ? 'auth-message-success' : 'auth-message-error'
        );
    }
});

