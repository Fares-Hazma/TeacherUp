
$(document).ready(function () {
    const grid = $('#savedTeachersGrid');
    const emptyState = $('#savedTeachersEmpty');
    const totalElement = $('#savedTeachersTotal');

    function getFavorites() {
        return JSON.parse(
            localStorage.getItem('teacherUpFavorites') || '[]'
        ).map(Number);
    }

    function escapeHTML(value) {
        return String(value ?? '').replace(/[&<>"']/g, function (char) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            }[char];
        });
    }

    function renderSavedTeachers() {
        const favorites = getFavorites();

        const savedTeachers = teachers.filter(function (teacher) {
            return favorites.includes(Number(teacher.id));
        });

        totalElement.text(savedTeachers.length);

        if (savedTeachers.length === 0) {
            grid.empty().hide();
            emptyState.show();
            return;
        }

        emptyState.hide();
        grid.show();

        grid.html(savedTeachers.map(function (teacher) {
            const imagePath = '../assets/images/teachers/' + teacher.image;

            return `
                <div class="saved-teacher-card">
                    <div class="saved-teacher-image">
                        <img src="${escapeHTML(imagePath)}"
                             alt="${escapeHTML(teacher.name)}"
                             onerror="this.style.display='none'">
                    </div>

                    <div class="saved-teacher-info">
                        <span class="saved-teacher-subject">
                            ${escapeHTML(teacher.subject)}
                        </span>

                        <h3>${escapeHTML(teacher.name)}</h3>

                        <div class="saved-teacher-rating">
                            <i class="fa-solid fa-star"></i>
                            <strong>${escapeHTML(teacher.rating)}</strong>
                            <span>(${escapeHTML(teacher.reviews)} reviews)</span>
                        </div>

                        <p class="saved-teacher-description">
                            ${escapeHTML(teacher.description)}
                        </p>

                        <div class="saved-teacher-meta">
                            <span>
                                <i class="fa-solid fa-location-dot"></i>
                                ${escapeHTML(teacher.location)}
                            </span>

                            <span>
                                <i class="fa-solid fa-briefcase"></i>
                                ${escapeHTML(teacher.experience)} Years Experience
                            </span>
                        </div>

                        <div class="saved-teacher-price">
                            ${escapeHTML(teacher.price)} EGP
                            <span>/ Session</span>
                        </div>

                        <div class="saved-teacher-actions">
                            <a href="teacher-profile.html?id=${encodeURIComponent(teacher.id)}"
                               class="btn-primary-custom">
                                View Profile
                            </a>

                            <button type="button"
                                    class="remove-saved-teacher"
                                    data-id="${escapeHTML(teacher.id)}"
                                    title="Remove from saved">
                                <i class="fa-solid fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join(''));
    }

    $(document).on('click', '.remove-saved-teacher', function () {
        const teacherId = Number($(this).data('id'));

        const favorites = getFavorites().filter(function (id) {
            return id !== teacherId;
        });

        localStorage.setItem(
            'teacherUpFavorites',
            JSON.stringify(favorites)
        );

        renderSavedTeachers();
    });

    renderSavedTeachers();
});

