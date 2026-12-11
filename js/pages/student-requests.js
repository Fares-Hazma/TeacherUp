
$(document).ready(function () {
    const requestsList = $('#requestsList');
    const requestsEmpty = $('#requestsEmpty');
    const statusFilter = $('#requestStatusFilter');

    const currentStudent = JSON.parse(
        localStorage.getItem('teacherUpCurrentStudent') || 'null'
    );

    const currentTeacher = JSON.parse(
        localStorage.getItem('teacherUpCurrentTeacher') || 'null'
    );

    if (!currentStudent) {
        window.location.href = currentTeacher
            ? 'teacher-dashboard.html'
            : 'login.html';
        return;
    }

    function getAllRequests() {
        const requests = JSON.parse(
            localStorage.getItem('teacherUpLessonRequests') || '[]'
        );

        return Array.isArray(requests) ? requests : [];
    }

    function saveAllRequests(requests) {
        localStorage.setItem(
            'teacherUpLessonRequests',
            JSON.stringify(requests)
        );
    }

    function getStudentRequests() {
        return getAllRequests().filter(function (request) {
            return String(request.studentId) === String(currentStudent.id) &&
                request.status !== 'cancelled';
        });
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

    function getTeacher(teacherId) {
        if (typeof teachers === 'undefined') {
            return null;
        }

        return teachers.find(function (teacher) {
            return String(teacher.id) === String(teacherId);
        });
    }

    function formatDate(dateValue) {
        if (!dateValue) {
            return 'Not specified';
        }

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return escapeHTML(dateValue);
        }

        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    }

    function formatDateTime(dateValue) {
        if (!dateValue) {
            return 'Not available';
        }

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return 'Not available';
        }

        return date.toLocaleString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
        });
    }

    function getSafeUrl(value) {
        try {
            const url = new URL(value);

            if (url.protocol === 'https:' || url.protocol === 'http:') {
                return url.href;
            }
        } catch (error) {
            return '';
        }

        return '';
    }

    function renderLessonDetails(request) {
        if (request.status !== 'accepted') {
            return '';
        }

        const details = request.lessonDetails || {};

        const hasDetails = details.date ||
            details.time ||
            details.location ||
            details.meetingLink ||
            details.notes;

        if (!hasDetails) {
            return `
                <div class="lesson-details-info">
                    <h4>
                        <i class="fa-solid fa-calendar-check"></i>
                        Lesson Details
                    </h4>

                    <p>The teacher has accepted your request but has not added the lesson details yet.</p>
                </div>
            `;
        }

        const meetingLink = getSafeUrl(details.meetingLink);

        return `
            <div class="lesson-details-info">
                <h4>
                    <i class="fa-solid fa-calendar-check"></i>
                    Lesson Details
                </h4>

                ${details.date ? `
                    <div class="lesson-detail-item">
                        <i class="fa-regular fa-calendar"></i>
                        <span>
                            <strong>Date:</strong>
                            ${formatDate(details.date)}
                        </span>
                    </div>
                ` : ''}

                ${details.time ? `
                    <div class="lesson-detail-item">
                        <i class="fa-regular fa-clock"></i>
                        <span>
                            <strong>Time:</strong>
                            ${escapeHTML(details.time)}
                        </span>
                    </div>
                ` : ''}

                ${details.location ? `
                    <div class="lesson-detail-item">
                        <i class="fa-solid fa-location-dot"></i>
                        <span>
                            <strong>Location:</strong>
                            ${escapeHTML(details.location)}
                        </span>
                    </div>
                ` : ''}

                ${meetingLink ? `
                    <div class="lesson-detail-item">
                        <i class="fa-solid fa-video"></i>
                        <span>
                            <strong>Online Lesson:</strong>
                            <a href="${escapeHTML(meetingLink)}"
                               target="_blank"
                               rel="noopener noreferrer">
                                Join Lesson
                            </a>
                        </span>
                    </div>
                ` : ''}

                ${details.notes ? `
                    <div class="lesson-detail-notes">
                        <strong>
                            <i class="fa-regular fa-note-sticky"></i>
                            Teacher Notes
                        </strong>

                        <p>${escapeHTML(details.notes)}</p>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function getStatusLabel(status) {
        const labels = {
            pending: 'Pending',
            accepted: 'Accepted',
            rejected: 'Rejected'
        };

        return labels[status] || 'Pending';
    }

    function getStatusMessage(status) {
        const messages = {
            pending: 'Your request is waiting for the teacher response.',
            accepted: 'Great! The teacher has accepted your lesson request.',
            rejected: 'The teacher has declined your lesson request.'
        };

        return messages[status] || messages.pending;
    }

    function renderStats(requests) {
        $('#totalRequests').text(requests.length);

        $('#pendingRequests').text(
            requests.filter(request => request.status === 'pending').length
        );

        $('#acceptedRequests').text(
            requests.filter(request => request.status === 'accepted').length
        );

        $('#rejectedRequests').text(
            requests.filter(request => request.status === 'rejected').length
        );
    }

    function renderRequests() {
        const allRequests = getStudentRequests();
        const selectedStatus = statusFilter.val();

        renderStats(allRequests);

        const filteredRequests = selectedStatus === 'all'
            ? allRequests
            : allRequests.filter(function (request) {
                return request.status === selectedStatus;
            });

        if (filteredRequests.length === 0) {
            requestsList.empty().hide();
            requestsEmpty.show();

            if (allRequests.length === 0) {
                requestsEmpty.find('h2').text('No Requests Yet');
                requestsEmpty.find('p').text(
                    'You have not sent any lesson requests yet.'
                );
            } else {
                requestsEmpty.find('h2').text('No Matching Requests');
                requestsEmpty.find('p').text(
                    'There are no requests with this status.'
                );
            }

            return;
        }

        requestsEmpty.hide();
        requestsList.show();

        requestsList.html(filteredRequests.map(function (request) {
            const teacher = getTeacher(request.teacherId);

            const teacherName = teacher
                ? teacher.name
                : request.teacherName || 'Teacher';

            const teacherImage = teacher && teacher.image
                ? '../assets/images/teachers/' + teacher.image
                : '../assets/images/teachers/default-teacher.png';

            const subject = request.subject ||
                (teacher ? teacher.subject : '') ||
                'Not specified';

            const grade = request.grade || 'Not specified';

            const lessonType = request.lessonType ||
                request.teachingType ||
                'Not specified';

            const status = ['pending', 'accepted', 'rejected'].includes(
                request.status
            ) ? request.status : 'pending';

            const requestDate = formatDate(
                request.createdAt || request.date
            );

            const preferredDate = formatDate(request.preferredDate);

            const updatedDate = formatDateTime(
                request.updatedAt || request.createdAt
            );

            return `
                <div class="request-card">
                    <div class="request-main-info">
                        <div class="request-teacher-image">
                            <img src="${escapeHTML(teacherImage)}"
                                 alt="${escapeHTML(teacherName)}"
                                 onerror="this.onerror=null;this.src='../assets/images/teachers/default-teacher.png'">
                        </div>

                        <div class="request-teacher-info">
                            <h3>${escapeHTML(teacherName)}</h3>

                            <p>
                                <i class="fa-solid fa-book"></i>
                                ${escapeHTML(subject)}
                            </p>

                            <div class="request-details">
                                <span>
                                    <i class="fa-solid fa-graduation-cap"></i>
                                    ${escapeHTML(grade)}
                                </span>

                                <span>
                                    <i class="fa-solid fa-chalkboard-user"></i>
                                    ${escapeHTML(lessonType)}
                                </span>

                                <span>
                                    <i class="fa-regular fa-calendar-check"></i>
                                    Preferred: ${preferredDate}
                                </span>
                            </div>

                            ${request.message ? `
                                <p class="request-message">
                                    ${escapeHTML(request.message)}
                                </p>
                            ` : ''}
                        </div>
                    </div>

                    <div class="request-date">
                        <i class="fa-regular fa-calendar"></i>
                        Sent: ${requestDate}
                    </div>

                    <div class="request-status-info ${status}">
                        <span class="request-status ${status}">
                            ${getStatusLabel(status)}
                        </span>

                        <p>${getStatusMessage(status)}</p>

                        <small>
                            Last updated: ${updatedDate}
                        </small>
                    </div>

                    ${renderLessonDetails({
                        ...request,
                        status: status
                    })}

                    <div class="request-actions">
                        <a href="teacher-profile.html?id=${encodeURIComponent(
                            request.teacherId || ''
                        )}"
                           class="view-request-btn">
                            View Profile
                        </a>

                        ${status === 'pending' ? `
                            <button type="button"
                                    class="cancel-request-btn"
                                    data-id="${escapeHTML(request.id)}">
                                Cancel Request
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join(''));
    }

    statusFilter.on('change', function () {
        renderRequests();
    });

    $(document).on('click', '.cancel-request-btn', function () {
        const requestId = String($(this).attr('data-id'));

        if (!confirm('Are you sure you want to cancel this request?')) {
            return;
        }

        const requests = getAllRequests();

        const updatedRequests = requests.filter(function (request) {
            return !(
                String(request.id) === requestId &&
                String(request.studentId) === String(currentStudent.id) &&
                request.status === 'pending'
            );
        });

        saveAllRequests(updatedRequests);
        renderRequests();
    });

    window.addEventListener('storage', function (event) {
        if (event.key === 'teacherUpLessonRequests') {
            renderRequests();
        }
    });

    renderRequests();
});
