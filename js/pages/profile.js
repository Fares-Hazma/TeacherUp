
$(document).ready(function () {
    const params = new URLSearchParams(window.location.search);
    const teacherId = params.get('id');
    const teacher = teachers.find(item => String(item.id) === String(teacherId));
    const container = $('#teacherProfileContent');

    if (!teacher) {
        container.html(`
            <div class="profile-not-found">
                <i class="fa-solid fa-user-slash"></i>
                <h2>Teacher Not Found</h2>
                <p>The teacher profile you're looking for doesn't exist.</p>
                <a href="search-teachers.html" class="btn-primary-custom">
                    Browse Teachers
                </a>
            </div>
        `);
        return;
    }

        const isRegistered = teacher.isRegistered === true;
        function getTeacherPlan() {
        let plan = teacher.plan || "free";

        if (!isRegistered) {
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

    const teacherPlan = getTeacherPlan();

    function getPlanBadge() {
        const plans = {
            premium: {
                icon: "fa-crown",
                name: "Premium",
                className: "profile-premium-badge"
            },
            pro: {
                icon: "fa-star",
                name: "Pro",
                className: "profile-pro-badge"
            },
            free: {
                icon: "fa-user",
                name: "Free",
                className: "profile-free-badge"
            }
        };

        const plan = plans[teacherPlan];

        return `
            <span class="profile-plan-badge ${plan.className}">
                <i class="fa-solid ${plan.icon}"></i>
                ${plan.name}
            </span>
        `;
    }
    const imagePath = teacher.image
        ? '../assets/images/teachers/' + teacher.image
        : '../assets/images/teachers/default-teacher.png';

    const reviewsStorageKey = `teacherUpReviews_${teacher.id}`;

    const grades = Array.isArray(teacher.grade)
        ? teacher.grade.filter(Boolean)
        : [teacher.grade].filter(Boolean);

    const teachingTypes = Array.isArray(teacher.teachingType)
        ? teacher.teachingType.filter(Boolean)
        : [teacher.teachingType].filter(Boolean);

    function escapeHTML(value) {
        return String(value ?? '').replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function getReviews() {
        return JSON.parse(localStorage.getItem(reviewsStorageKey) || "[]");
    }

    function getRatingData() {
        const reviews = getReviews();

        if (reviews.length === 0) {
            return {
                rating: teacher.rating || 0,
                count: teacher.reviews || 0,
                label: isRegistered ? "student reviews" : "demo reviews"
            };
        }

        const totalRating = reviews.reduce((sum, review) => {
            return sum + Number(review.rating);
        }, 0);

        return {
            rating: (totalRating / reviews.length).toFixed(1),
            count: reviews.length,
            label: "student reviews"
        };
    }

    const ratingData = getRatingData();

    const profileHTML = `
        <div class="profile-main-card">
            <div class="profile-image-wrapper">
                <img src="${escapeHTML(imagePath)}"
                     alt="${escapeHTML(teacher.name)}"
                     onerror="this.src='../assets/images/teachers/default-teacher.png'">

                ${isRegistered ? '' : '<span class="profile-demo-badge">Demo Profile</span>'}
            </div>

            <div class="profile-main-info">
                <span class="profile-subject-badge">${escapeHTML(teacher.subject)}</span>

            <div class="profile-name-row">
                    <h1>${escapeHTML(teacher.name)}</h1>
                    ${getPlanBadge()}
            </div>

                <div class="profile-rating">
                    <i class="fa-solid fa-star"></i>
                    <strong id="profileAverageRating">${ratingData.rating}</strong>
                    <span id="profileRatingCount">(${ratingData.count} ${ratingData.label})</span>
                </div>

                <p class="profile-description">${escapeHTML(teacher.description)}</p>

                <div class="profile-meta">
                    <div class="profile-meta-item">
                        <i class="fa-solid fa-briefcase"></i>
                        ${escapeHTML(teacher.experience)} Years Experience
                    </div>

                    <div class="profile-meta-item">
                        <i class="fa-solid fa-location-dot"></i>
                        ${escapeHTML(teacher.location)}
                    </div>

                    <div class="profile-meta-item">
                        <i class="fa-solid fa-laptop"></i>
                        ${teachingTypes.map(escapeHTML).join(' / ')}
                    </div>
                </div>

                <div class="profile-actions">
                    <a href="login.html" class="btn-orange">
                        <i class="fa-solid fa-message"></i>
                        Contact Teacher
                    </a>

                    <button class="profile-favorite-btn" id="profileFavorite"
                        data-id="${teacher.id}" type="button">
                        <i class="fa-regular fa-heart"></i>
                        Save Teacher
                    </button>
                </div>
            </div>
        </div>

        <div class="profile-sections">
            <div class="profile-left-column">
                <div class="profile-section-card">
                    <h2>About the Teacher</h2>
                    <p>${escapeHTML(teacher.description)}</p>
                    <p>
                        Teaching experience: ${escapeHTML(teacher.experience)} years.
                        Focused on helping students understand concepts,
                        improve their skills and achieve their learning goals.
                    </p>
                </div>

                <div class="profile-section-card">
                    <h2>Subjects</h2>
                    <div class="profile-subject-list">
                        <span class="profile-subject-item">${escapeHTML(teacher.subject)}</span>
                    </div>
                </div>

                <div class="profile-section-card">
                    <h2>Grades</h2>
                    <div class="profile-grade-list">
                        ${grades.map(grade => `
                            <div class="profile-grade-item">
                                <i class="fa-solid fa-graduation-cap"></i>
                                ${escapeHTML(grade)}
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="profile-section-card">
                    <h2>Teaching Methods</h2>
                    <div class="profile-grade-list">
                        ${teachingTypes.map(type => `
                            <div class="profile-grade-item">
                                <i class="fa-solid ${type === 'Online' ? 'fa-laptop' : 'fa-location-dot'}"></i>
                                ${type === 'Online' ? 'Online Sessions' : 'In-Person Sessions'}
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="profile-section-card" id="reviewsSection">
                    <h2>Student Reviews & Ratings</h2>
                    <div id="reviewsSummary"></div>
                    <div id="reviewsList"></div>

                    <div class="review-form-wrapper">
                        <h3>Write a Review</h3>
                        <div id="reviewFormMessage"></div>

                        <form id="reviewForm">
                            <label for="reviewRating">Your Rating</label>

                            <div class="review-star-input">
                                <input type="radio" name="reviewRating" id="star5" value="5">
                                <label for="star5"><i class="fa-solid fa-star"></i></label>
                                <input type="radio" name="reviewRating" id="star4" value="4">
                                <label for="star4"><i class="fa-solid fa-star"></i></label>
                                <input type="radio" name="reviewRating" id="star3" value="3">
                                <label for="star3"><i class="fa-solid fa-star"></i></label>
                                <input type="radio" name="reviewRating" id="star2" value="2">
                                <label for="star2"><i class="fa-solid fa-star"></i></label>
                                <input type="radio" name="reviewRating" id="star1" value="1">
                                <label for="star1"><i class="fa-solid fa-star"></i></label>
                            </div>

                            <label for="reviewComment">Your Review</label>

                            <textarea id="reviewComment" rows="4" maxlength="500"
                                placeholder="Share your experience with this teacher..."
                                required></textarea>

                            <button type="submit" class="btn-primary-custom">
                                Submit Review
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <aside class="profile-sidebar">
                <div class="profile-price-card">
                    <h3>Lesson Information</h3>

                    <div class="profile-price">
                        <strong>${escapeHTML(teacher.price)} EGP</strong>
                        <span>/ Session</span>
                    </div>

                    <div class="profile-price-details">
                        <div>
                            <i class="fa-solid fa-check-circle"></i>
                            ${escapeHTML(teacher.subject)}
                        </div>

                        <div>
                            <i class="fa-solid fa-check-circle"></i>
                            ${grades.map(escapeHTML).join(', ')}
                        </div>

                        <div>
                            <i class="fa-solid fa-check-circle"></i>
                            ${teachingTypes.map(escapeHTML).join(' / ')}
                        </div>

                        <div>
                            <i class="fa-solid fa-check-circle"></i>
                            ${escapeHTML(teacher.location)}
                        </div>
                    </div>

                    <button type="button"
                        class="btn-primary-custom profile-contact-btn"
                        id="requestLessonBtn">
                        Request a Lesson
                    </button>

                    ${isRegistered ? '' : '<p>Demo profile — information is for demonstration only.</p>'}
                </div>
            </aside>
        </div>

        <div class="modal fade" id="requestLessonModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Request a Lesson</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <form id="requestLessonForm">
                        <div class="modal-body">
                            <div class="mb-3">
                                <label for="requestGrade" class="form-label">Grade</label>
                                <select id="requestGrade" class="form-select" required>
                                    <option value="">Select your grade</option>
                                    ${grades.map(grade => `
                                        <option value="${escapeHTML(grade)}">${escapeHTML(grade)}</option>
                                    `).join('')}
                                </select>
                            </div>

                            <div class="mb-3">
                                <label for="requestLessonType" class="form-label">Lesson Type</label>
                                <select id="requestLessonType" class="form-select" required>
                                    <option value="">Select lesson type</option>
                                    ${teachingTypes.map(type => `
                                        <option value="${escapeHTML(type)}">${escapeHTML(type)}</option>
                                    `).join('')}
                                </select>
                            </div>

                            <div class="mb-3">
                                <label for="requestPreferredDate" class="form-label">Preferred Date</label>
                                <input type="date" id="requestPreferredDate" class="form-control" required>
                            </div>

                            <div class="mb-3">
                                <label for="requestMessage" class="form-label">Additional Message</label>
                                <textarea id="requestMessage" class="form-control"
                                    rows="3" maxlength="500"
                                    placeholder="Write any additional details..."></textarea>
                            </div>
                        </div>

                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                                Cancel
                            </button>

                            <button type="submit" class="btn-primary-custom">
                                Send Request
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;

    container.html(profileHTML);

    $('#requestLessonBtn').on('click', function () {
        const student = JSON.parse(localStorage.getItem('teacherUpCurrentStudent') || 'null');
        const teacherAccount = JSON.parse(localStorage.getItem('teacherUpCurrentTeacher') || 'null');

        if (teacherAccount) {
            alert('Teacher accounts cannot send lesson requests.');
            return;
        }

        if (!student) {
            window.location.href = 'login.html';
            return;
        }

        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split('T')[0];

        $('#requestPreferredDate').attr('min', localDate);

        bootstrap.Modal.getOrCreateInstance(
            document.getElementById('requestLessonModal')
        ).show();
    });

    $('#requestLessonForm').on('submit', function (event) {
        event.preventDefault();

        const student = JSON.parse(localStorage.getItem('teacherUpCurrentStudent') || 'null');
        const teacherAccount = JSON.parse(localStorage.getItem('teacherUpCurrentTeacher') || 'null');

        if (teacherAccount || !student) {
            alert('Please login with a student account.');
            window.location.href = 'login.html';
            return;
        }

        const grade = $('#requestGrade').val();
        const lessonType = $('#requestLessonType').val();
        const preferredDate = $('#requestPreferredDate').val();
        const message = $('#requestMessage').val().trim();

        if (!grade || !lessonType || !preferredDate) {
            alert('Please complete all required fields.');
            return;
        }

        const selectedDate = new Date(preferredDate + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert('Please select a future date.');
            return;
        }

        let requests = JSON.parse(localStorage.getItem('teacherUpLessonRequests') || '[]');

        if (!Array.isArray(requests)) {
            requests = [];
        }

        requests.push({
            id: Date.now(),
            studentId: student.id,
            studentName: student.name || 'Student',
            teacherId: teacher.id,
            teacherName: teacher.name,
            subject: teacher.subject,
            grade,
            lessonType,
            preferredDate,
            message,
            status: 'pending',
            createdAt: new Date().toISOString()
        });

        localStorage.setItem('teacherUpLessonRequests', JSON.stringify(requests));

        alert('Your lesson request has been sent successfully!');
        window.location.href = 'student-requests.html';
    });

    function renderReviews() {
        const reviews = getReviews();

        const totalRating = reviews.reduce((sum, review) => {
            return sum + Number(review.rating);
        }, 0);

        const averageRating = reviews.length
            ? (totalRating / reviews.length).toFixed(1)
            : "0.0";

        $('#reviewsSummary').html(`
            <div class="reviews-summary">
                <strong>${averageRating}</strong>
                <div>
                    <div class="review-stars">
                        ${Array.from({ length: 5 }, (_, index) => `
                            <i class="fa-solid fa-star ${index < Math.round(Number(averageRating)) ? 'active' : ''}"></i>
                        `).join('')}
                    </div>
                    <span>${reviews.length} student reviews</span>
                </div>
            </div>
        `);

        if (reviews.length === 0) {
            $('#reviewsList').html(`
                <div class="no-reviews">
                    <i class="fa-regular fa-comment-dots"></i>
                    <p>No student reviews yet. Be the first to review this teacher.</p>
                </div>
            `);
            return;
        }

        $('#reviewsList').html(
            reviews.slice().reverse().map(review => `
                <div class="review-item">
                    <div class="review-item-header">
                        <strong>${escapeHTML(review.studentName)}</strong>
                        <span>${escapeHTML(review.date)}</span>
                    </div>

                    <div class="review-stars">
                        ${Array.from({ length: 5 }, (_, index) => `
                            <i class="fa-solid fa-star ${index < Number(review.rating) ? 'active' : ''}"></i>
                        `).join('')}
                    </div>

                    <p>${escapeHTML(review.comment)}</p>
                </div>
            `).join('')
        );
    }

    function updateProfileRating() {
        const ratingData = getRatingData();

        $('#profileAverageRating').text(ratingData.rating);
        $('#profileRatingCount').text(`(${ratingData.count} ${ratingData.label})`);
    }

    function updateReviewForm() {
        const student = JSON.parse(localStorage.getItem("teacherUpCurrentStudent") || "null");
        const teacherAccount = JSON.parse(localStorage.getItem("teacherUpCurrentTeacher") || "null");

        if (!student) {
            $('#reviewForm').hide();
            $('#reviewFormMessage').html(`
                <p>Please <a href="login.html">login as a student</a> to write a review.</p>
            `);
            return;
        }

        if (teacherAccount) {
            $('#reviewForm').hide();
            $('#reviewFormMessage').text("Teacher accounts cannot submit student reviews.");
            return;
        }

        const existingReview = getReviews().some(review => {
            return String(review.studentId) === String(student.id);
        });

        if (existingReview) {
            $('#reviewForm').hide();
            $('#reviewFormMessage').text("You have already reviewed this teacher.");
            return;
        }

        $('#reviewForm').show();
        $('#reviewFormMessage').empty();
    }

    $('#reviewForm').on('submit', function (event) {
        event.preventDefault();

        const student = JSON.parse(localStorage.getItem("teacherUpCurrentStudent") || "null");

        if (!student) {
            updateReviewForm();
            return;
        }

        const rating = Number($('input[name="reviewRating"]:checked').val());
        const comment = $('#reviewComment').val().trim();

        if (!rating || rating < 1 || rating > 5) {
            $('#reviewFormMessage').text("Please select a rating from 1 to 5 stars.");
            return;
        }

        if (!comment) {
            $('#reviewFormMessage').text("Please write your review.");
            return;
        }

        const reviews = getReviews();

        if (reviews.some(review => String(review.studentId) === String(student.id))) {
            updateReviewForm();
            return;
        }

        reviews.push({
            id: Date.now(),
            studentId: student.id,
            studentName: student.name || "Student",
            rating,
            comment,
            date: new Date().toLocaleDateString()
        });

        localStorage.setItem(reviewsStorageKey, JSON.stringify(reviews));

        this.reset();
        renderReviews();
        updateProfileRating();
        updateReviewForm();
    });

    function updateFavoriteButton() {
        let favorites = JSON.parse(localStorage.getItem('teacherUpFavorites') || '[]');
        favorites = favorites.map(Number);

        const button = $('#profileFavorite');
        const isFavorite = favorites.includes(Number(teacher.id));

        button.toggleClass('active', isFavorite);

        button.html(`
            <i class="${isFavorite ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            ${isFavorite ? 'Saved' : 'Save Teacher'}
        `);
    }

    $(document).on('click', '#profileFavorite', function () {
        let favorites = JSON.parse(localStorage.getItem('teacherUpFavorites') || '[]');
        favorites = favorites.map(Number);

        if (favorites.includes(Number(teacher.id))) {
            favorites = favorites.filter(id => id !== Number(teacher.id));
        } else {
            favorites.push(Number(teacher.id));
        }

        localStorage.setItem('teacherUpFavorites', JSON.stringify(favorites));
        updateFavoriteButton();
    });

    renderReviews();
    updateReviewForm();
    updateFavoriteButton();
});

