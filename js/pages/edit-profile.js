$(document).ready(function () {
    const currentStudent = JSON.parse(
        localStorage.getItem('teacherUpCurrentStudent') || 'null'
    );

    if (!currentStudent) {
        window.location.href = 'student-register.html';
        return;
    }

    $('#editStudentName').val(currentStudent.name || '');
    $('#editStudentEmail').val(currentStudent.email || '');
    $('#editStudentPhone').val(currentStudent.phone || '');
    $('#editStudentGrade').val(currentStudent.grade || '');

    $('#editProfileForm').on('submit', function (e) {
        e.preventDefault();

        const name = $('#editStudentName').val().trim();
        const phone = $('#editStudentPhone').val().trim();
        const grade = $('#editStudentGrade').val();

        const message = $('#editProfileMessage');

        message.removeClass('auth-message-success auth-message-error');

        if (name.length < 3) {
            showMessage('Please enter a valid full name.', false);
            return;
        }

        if (!grade) {
            showMessage('Please select your educational grade.', false);
            return;
        }

        const updatedStudent = {
            ...currentStudent,
            name: name,
            phone: phone,
            grade: grade
        };

        localStorage.setItem(
            'teacherUpCurrentStudent',
            JSON.stringify(updatedStudent)
        );

        const students = JSON.parse(
            localStorage.getItem('teacherUpStudents') || '[]'
        );

        const studentIndex = students.findIndex(
            student => student.id === currentStudent.id
        );

        if (studentIndex !== -1) {
            students[studentIndex] = updatedStudent;

            localStorage.setItem(
                'teacherUpStudents',
                JSON.stringify(students)
            );
        }

        showMessage('Profile updated successfully!', true);

        setTimeout(function () {
            window.location.href = 'student-dashboard.html';
        }, 1000);
    });

    function showMessage(text, success) {
        const message = $('#editProfileMessage');

        message.text(text);

        message.addClass(
            success ? 'auth-message-success' : 'auth-message-error'
        );
    }
});

