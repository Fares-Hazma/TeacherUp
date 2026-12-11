$(document).ready(function () {
    const currentStudent = JSON.parse(
        localStorage.getItem('teacherUpCurrentStudent') || 'null'
    );

    if (!currentStudent) {
        window.location.href = 'student-register.html';
        return;
    }

    const favorites = JSON.parse(
        localStorage.getItem('teacherUpFavorites') || '[]'
    );

    const savedTeachers = teachers.filter(teacher =>
        favorites.includes(teacher.id)
    );

    $('#studentDashboardName').text(currentStudent.name.split(' ')[0]);
    $('#studentDashboardGrade').text(currentStudent.grade || 'Not specified');

    $('#profileStudentName').text(currentStudent.name || '-');
    $('#profileStudentEmail').text(currentStudent.email || '-');
    $('#profileStudentPhone').text(currentStudent.phone || '-');
    $('#profileStudentGrade').text(currentStudent.grade || '-');

    $('#savedTeachersCount').text(savedTeachers.length);
    $('#lessonRequestsCount').text(0);

    renderSavedTeachers(savedTeachers);

    $('#logoutBtn').on('click', function () {
    localStorage.removeItem('teacherUpCurrentStudent');
    localStorage.removeItem('teacherUpCurrentTeacher');
    window.location.href = 'login.html';
    });

    function renderSavedTeachers(savedTeachers) {
        const container = $('#dashboardSavedTeachers');

        container.empty();

        if (savedTeachers.length === 0) {
            $('#savedTeachersEmpty').show();
            container.hide();
            return;
        }

        $('#savedTeachersEmpty').hide();
        container.show();

        savedTeachers.slice(0, 3).forEach(function (teacher) {
            const card = `
                <div class="teacher-card">
                    <div class="teacher-card-image">
                        <img src="../assets/images/teachers/${teacher.image}"
                             alt="${teacher.name}"
                             onerror="this.src='../assets/images/general/default-teacher.png'">

                        <button class="favorite-btn active"
                                data-teacher-id="${teacher.id}">
                            <i class="fa-solid fa-heart"></i>
                        </button>
                    </div>

                    <div class="teacher-card-content">
                        <h3>${teacher.name}</h3>

                        <span class="teacher-subject">
                            ${teacher.subject}
                        </span>

                        <div class="teacher-rating">
                            <i class="fa-solid fa-star"></i>
                            <span>${teacher.rating}</span>
                            <span class="reviews-count">(${teacher.reviews} reviews)</span>
                        </div>

                        <p class="teacher-description">
                            ${teacher.description}
                        </p>

                        <div class="teacher-card-footer">
                            <span class="teacher-price">
                                ${teacher.price} EGP
                            </span>

                            <a href="teacher-profile.html?id=${teacher.id}"
                               class="btn-primary-custom">
                                View Profile
                            </a>
                        </div>
                    </div>
                </div>
            `;

            container.append(card);
        });

        container.find('.favorite-btn').on('click', function () {
            const teacherId = Number($(this).data('teacher-id'));

            let currentFavorites = JSON.parse(
                localStorage.getItem('teacherUpFavorites') || '[]'
            );

            currentFavorites = currentFavorites.filter(id => id !== teacherId);

            localStorage.setItem(
                'teacherUpFavorites',
                JSON.stringify(currentFavorites)
            );

            const updatedTeachers = teachers.filter(teacher =>
                currentFavorites.includes(teacher.id)
            );

            $('#savedTeachersCount').text(updatedTeachers.length);

            renderSavedTeachers(updatedTeachers);
        });
    }
});