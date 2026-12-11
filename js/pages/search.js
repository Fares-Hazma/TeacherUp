
$(document).ready(function () {
    const searchParams = new URLSearchParams(window.location.search);

    const initialQuery = searchParams.get('q') || '';
    const initialSubject = searchParams.get('subject') || '';

    $('#searchQuery').val(initialQuery);

    if (initialSubject) {
        $('input[name="subject"][value="' + initialSubject + '"]').prop('checked', true);
    }

    function escapeHTML(value) {
        return String(value ?? '').replace(/[&<>"']/g, function (char) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[char];
        });
    }

    
    function getTeacherPlan(teacher) {
        let plan = teacher.plan || "free";

        if (teacher.isRegistered !== true) {
            const demoPlans = JSON.parse(
                localStorage.getItem("teacherUpDemoTeacherPlans") || "{}"
            );

            plan = demoPlans[String(teacher.id)] || plan;
        }

        plan = String(plan).toLowerCase();

        if (plan === "premium" || plan === "pro") {
            return plan;
        }

        return "free";
    }


    function getPlanPriority(teacher) {
        const priorities = {
            premium: 1,
            pro: 2,
            free: 3
        };

        return priorities[getTeacherPlan(teacher)];
    }

    function getSelectedSubjects() {
        return $('input[name="subject"]:checked')
            .map(function () {
                return $(this).val();
            })
            .get();
    }

    function getSelectedTypes() {
        return $('input[name="teachingType"]:checked')
            .map(function () {
                return $(this).val();
            })
            .get();
    }

    function getFilteredTeachers() {
        const query = $('#searchQuery').val().trim().toLowerCase();
        const subjects = getSelectedSubjects();
        const grade = $('#gradeFilter').val();
        const types = getSelectedTypes();
        const price = $('#priceFilter').val();

        let results = teachers.filter(function (teacher) {
            const grades = Array.isArray(teacher.grade)
                ? teacher.grade
                : [teacher.grade];

            const teachingTypes = Array.isArray(teacher.teachingType)
                ? teacher.teachingType
                : [teacher.teachingType];

            const matchesQuery =
                teacher.name.toLowerCase().includes(query) ||
                teacher.subject.toLowerCase().includes(query) ||
                grades.some(item => String(item).toLowerCase().includes(query)) ||
                teacher.location.toLowerCase().includes(query);

            const matchesSubject =
                subjects.length === 0 || subjects.includes(teacher.subject);

            const matchesGrade =
                !grade || grades.includes(grade);

            const matchesType =
                types.length === 0 ||
                types.some(type => teachingTypes.includes(type));

            let matchesPrice = true;

            if (price) {
                const [min, max] = price.split('-').map(Number);
                matchesPrice = teacher.price >= min && teacher.price <= max;
            }

            return matchesQuery &&
                matchesSubject &&
                matchesGrade &&
                matchesType &&
                matchesPrice;
        });

        const sortValue = $('#sortTeachers').val();

        if (sortValue === 'price-low') {
            results.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-high') {
            results.sort((a, b) => b.price - a.price);
        } else {
            results.sort((a, b) => {
                return getPlanPriority(a) - getPlanPriority(b);
            });
        }

        return results;
    }

    function renderTeachers(results) {
        const grid = $('#searchTeachersGrid');
        grid.empty();

        $('#resultsCount').text(results.length + ' teachers found');

        if (results.length === 0) {
            $('#noResults').show();
            grid.hide();
            return;
        }

        $('#noResults').hide();
        grid.show();

        results.forEach(function (teacher) {
            const grades = Array.isArray(teacher.grade)
                ? teacher.grade
                : [teacher.grade];

            const teachingTypes = Array.isArray(teacher.teachingType)
                ? teacher.teachingType
                : [teacher.teachingType];

            const isRegistered = teacher.isRegistered === true;
            const plan = getTeacherPlan(teacher);

            const profileLink = isRegistered
                ? `teacher-public-profile.html?id=${teacher.id}`
                : `teacher-profile.html?id=${teacher.id}`;

            const imagePath = teacher.image
                ? '../assets/images/teachers/' + encodeURIComponent(teacher.image)
                : '';

            const imageHTML = imagePath
                ? `<img src="${imagePath}" alt="${escapeHTML(teacher.name)}" onerror="this.style.display='none'">`
                : `<div class="teacher-placeholder">
                    <i class="fa-solid fa-user"></i>
                   </div>`;

            const badgeText = isRegistered ? 'New Teacher' : 'Demo Profile';

            const planBadgeHTML = plan !== 'free'
                ? `<span class="teacher-plan-badge ${plan}-plan-badge">
                    <i class="fa-solid ${plan === 'premium' ? 'fa-crown' : 'fa-star'}"></i>
                    ${plan === 'premium' ? 'Premium' : 'Pro'}
                   </span>`
                : '';

            const ratingHTML = isRegistered
                ? `<span class="new-profile-label">
                    <i class="fa-solid fa-sparkles"></i>
                    New Profile
                   </span>`
                : `<div class="teacher-rating">
                    <i class="fa-solid fa-star"></i>
                    <span>${escapeHTML(teacher.rating)}</span>
                    <span class="rating-reviews">(${escapeHTML(teacher.reviews)} reviews)</span>
                   </div>`;

            const card = `
                <div class="teacher-card ${plan !== 'free' ? plan + '-teacher-card' : ''}">
                    <div class="teacher-image">
                        ${imageHTML}

                        <span class="teacher-badge ${isRegistered ? 'new-teacher-badge' : ''}">
                            ${badgeText}
                        </span>

                        ${planBadgeHTML}

                        <button class="favorite-btn" data-id="${teacher.id}" type="button">
                            <i class="fa-regular fa-heart"></i>
                        </button>
                    </div>

                    <div class="teacher-info">
                        ${ratingHTML}

                        <h3>${escapeHTML(teacher.name)}</h3>

                        <span class="teacher-subject">${escapeHTML(teacher.subject)}</span>

                        <p class="teacher-description">${escapeHTML(teacher.description)}</p>

                        <div class="teacher-details">
                            <span>
                                <i class="fa-solid fa-graduation-cap"></i>
                                ${escapeHTML(grades.join(', '))}
                            </span>

                            <span>
                                <i class="fa-solid fa-location-dot"></i>
                                ${escapeHTML(teacher.location)}
                            </span>

                            <span>
                                <i class="fa-solid fa-laptop"></i>
                                ${escapeHTML(teachingTypes.join(' / '))}
                            </span>
                        </div>

                        <div class="teacher-card-footer">
                            <div class="teacher-price">
                                <strong>${escapeHTML(teacher.price)} EGP</strong>
                                <span>per session</span>
                            </div>

                            <a href="${profileLink}" class="btn-primary-custom teacher-view-btn">
                                View Profile
                            </a>
                        </div>
                    </div>
                </div>
            `;

            grid.append(card);
        });

        updateFavorites();
    }

    function updateFavorites() {
        const favorites = JSON.parse(
            localStorage.getItem('teacherUpFavorites') || '[]'
        );

        $('.favorite-btn').each(function () {
            const id = Number($(this).data('id'));

            if (favorites.includes(id)) {
                $(this).addClass('active');
                $(this).find('i')
                    .removeClass('fa-regular')
                    .addClass('fa-solid');
            } else {
                $(this).removeClass('active');
                $(this).find('i')
                    .removeClass('fa-solid')
                    .addClass('fa-regular');
            }
        });
    }

    function applyFilters() {
        renderTeachers(getFilteredTeachers());
    }

    $('#teachersPageSearch').on('submit', function (e) {
        e.preventDefault();
        applyFilters();
    });

    $('#applyFilters').on('click', applyFilters);

    $('#sortTeachers').on('change', applyFilters);

    $('#clearFilters').on('click', function () {
        $('#searchQuery').val('');
        $('input[type="checkbox"]').prop('checked', false);
        $('#gradeFilter').val('');
        $('#priceFilter').val('');
        $('#sortTeachers').val('default');

        applyFilters();
    });

    $(document).on('click', '.favorite-btn', function () {
        const id = Number($(this).data('id'));

        let favorites = JSON.parse(
            localStorage.getItem('teacherUpFavorites') || '[]'
        );

        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        localStorage.setItem('teacherUpFavorites', JSON.stringify(favorites));

        updateFavorites();
    });

    applyFilters();
});


