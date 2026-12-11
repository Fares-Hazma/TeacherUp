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

    $('#teacherDescription').on('input', function () {
        $('#descriptionCount').text($(this).val().length);
    });

    $('#teacherRegisterForm').on('submit', async function (e) {
        e.preventDefault();

        const name = $('#teacherName').val().trim();
        const email = $('#teacherEmail').val().trim().toLowerCase();
        const phone = $('#teacherPhone').val().trim();
        const location = $('#teacherLocation').val().trim();
        const subject = $('#teacherSubject').val();
        const experience = $('#teacherExperience').val();
        const price = Number($('#teacherPrice').val());
        const grade = $('#teacherGrades').val();
        const teachingType = $('input[name="teachingMethod"]:checked')
            .map(function () {
                return this.value;
            }).get();
        const description = $('#teacherDescription').val().trim();
        const password = $('#teacherPassword').val();
        const confirmPassword = $('#teacherConfirmPassword').val();
        const terms = $('#teacherTerms').is(':checked');

        if (name.length < 3) {
            showMessage('Please enter your full name.', false);
            return;
        }

        if (!email || !phone || !location) {
            showMessage('Please complete your personal information.', false);
            return;
        }

        if (!subject || !experience || !grade || price <= 0) {
            showMessage('Please complete your teaching information.', false);
            return;
        }

        if (teachingType.length === 0) {
            showMessage('Please select at least one teaching method.', false);
            return;
        }

        if (description.length < 30) {
            showMessage('Your description must contain at least 30 characters.', false);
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

        const teacherAccounts = JSON.parse(
            localStorage.getItem('teacherUpTeacherAccounts') || '[]'
        );

        const emailExists = students.some(user => user.email === email) ||
            teacherAccounts.some(user => user.email === email);

        if (emailExists) {
            showMessage('This email is already registered.', false);
            return;
        }

        const passwordHash = await hashPassword(password);

        const teacher = {
            id: Date.now(),
            name,
            email,
            phone,
            location,
            subject,
            grade: [grade],
            teachingType,
            price,
            experience,
            rating: 0,
            reviews: 0,
            image: 'default-teacher.png',
            description,
            passwordHash,
            createdAt: new Date().toISOString()
        };

        teacherAccounts.push(teacher);

        localStorage.setItem(
            'teacherUpTeacherAccounts',
            JSON.stringify(teacherAccounts)
        );

        localStorage.setItem(
            'teacherUpCurrentTeacher',
            JSON.stringify(teacher)
        );

        showMessage('Your teacher account has been created successfully!', true);

        setTimeout(function () {
            window.location.href = 'teacher-dashboard.html';
        }, 1200);
    });

    async function hashPassword(password) {
        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest('SHA-256', data);

        return Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, '0'))
            .join('');
    }

    function showMessage(text, success) {
        const message = $('#teacherRegisterMessage');

        message.text(text);
        message.removeClass('teacher-register-success teacher-register-error');

        message.addClass(
            success ? 'teacher-register-success' : 'teacher-register-error'
        );
    }
});


