
document.addEventListener("DOMContentLoaded", function () {
    const teacher = JSON.parse(
        localStorage.getItem("teacherUpCurrentTeacher") || "null"
    );

    if (!teacher) {
        window.location.href = "login.html";
        return;
    }

    const setText = (id, value) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value || "-";
        }
    };

    const escapeHTML = (value) => {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    };

    const fullName = teacher.name || "Teacher";

    const initials = fullName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join("");

    setText("teacherName", fullName);
    setText("profileName", fullName);
    setText("teacherInitials", initials || "T");
    setText("profileSubject", teacher.subject);
    setText("profileEmail", teacher.email);
    setText("profilePhone", teacher.phone);
    setText("profileLocation", teacher.location);

    setText(
        "profilePrice",
        teacher.price ? `${teacher.price} EGP / Session` : "-"
    );

    setText("profileExperience", teacher.experience);

    setText(
        "profileGrade",
        Array.isArray(teacher.grade)
            ? teacher.grade.join(", ")
            : teacher.grade
    );

    setText(
        "profileMethods",
        Array.isArray(teacher.teachingType)
            ? teacher.teachingType.join(", ")
            : teacher.teachingType
    );

    setText("profileDescription", teacher.description);

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("teacherUpCurrentTeacher");
            localStorage.removeItem("teacherUpCurrentStudent");
            window.location.href = "login.html";
        });
    }

    const publicProfileBtn = document.getElementById("publicProfileBtn");

    if (publicProfileBtn) {
        publicProfileBtn.href = `teacher-profile.html?id=${encodeURIComponent(teacher.id)}`;
    }

    const requestsList = document.getElementById("teacherRequestsList");
    const emptyRequests = document.getElementById("teacherRequestsEmpty");
    const requestsCount = document.getElementById("teacherRequestsCount");
    const requestsStat = document.getElementById("requestsCount");
    const requestFilter = document.getElementById("teacherRequestFilter");

    function getRequests() {
        const requests = JSON.parse(
            localStorage.getItem("teacherUpLessonRequests") || "[]"
        );

        return Array.isArray(requests) ? requests : [];
    }

    function saveRequests(requests) {
        localStorage.setItem(
            "teacherUpLessonRequests",
            JSON.stringify(requests)
        );
    }

    function getTeacherRequests() {
        return getRequests().filter(function (request) {
            return String(request.teacherId) === String(teacher.id) &&
                request.status !== "cancelled";
        });
    }

    function formatDate(dateValue) {
        if (!dateValue) {
            return "Not specified";
        }

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return String(dateValue);
        }

        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    }

    function getStatusLabel(status) {
        const labels = {
            pending: "Pending",
            accepted: "Accepted",
            rejected: "Rejected",
            completed: "Completed"
        };

        return labels[status] || "Pending";
    }

    function renderStats(requests) {
        if (requestsCount) {
            requestsCount.textContent = `${requests.length} Requests`;
        }

        if (requestsStat) {
            requestsStat.textContent = requests.length;
        }
    }

    function renderLessonDetails(request) {
        const details = request.lessonDetails || {};

        if (!Object.values(details).some(value => value)) {
            return "";
        }

        return `
            <div class="teacher-lesson-details">
                <h4>
                    <i class="fa-solid fa-calendar-check"></i>
                    Lesson Details
                </h4>

                ${details.date ? `
                    <div>
                        <i class="fa-regular fa-calendar"></i>
                        <span>
                            <strong>Date:</strong>
                            ${escapeHTML(formatDate(details.date))}
                        </span>
                    </div>
                ` : ""}

                ${details.time ? `
                    <div>
                        <i class="fa-regular fa-clock"></i>
                        <span>
                            <strong>Time:</strong>
                            ${escapeHTML(details.time)}
                        </span>
                    </div>
                ` : ""}

                ${details.location ? `
                    <div>
                        <i class="fa-solid fa-location-dot"></i>
                        <span>
                            <strong>Location:</strong>
                            ${escapeHTML(details.location)}
                        </span>
                    </div>
                ` : ""}

                ${details.meetingLink ? `
                    <div>
                        <i class="fa-solid fa-video"></i>
                        <span>
                            <strong>Meeting Link:</strong>
                            <a href="${escapeHTML(details.meetingLink)}"
                               target="_blank"
                               rel="noopener noreferrer">
                                Open Meeting
                            </a>
                        </span>
                    </div>
                ` : ""}

                ${details.notes ? `
                    <div class="teacher-lesson-notes">
                        <strong>
                            <i class="fa-regular fa-note-sticky"></i>
                            Notes
                        </strong>
                        <p>${escapeHTML(details.notes)}</p>
                    </div>
                ` : ""}
            </div>
        `;
    }

    function renderCommissionDetails(request) {
        const commission = request.commissionDetails;

        if (!commission) {
            return "";
        }

        return `
            <div class="teacher-commission-details">
                <h4>
                    <i class="fa-solid fa-wallet"></i>
                    Lesson Earnings
                </h4>

                <div>
                    <span>Lesson Price</span>
                    <strong>${commission.lessonPrice} EGP</strong>
                </div>

                <div>
                    <span>
                        TeacherUp Commission (${commission.commissionRate}%)
                    </span>
                    <strong>${commission.commissionAmount} EGP</strong>
                </div>

                <div>
                    <span>Teacher Earnings</span>
                    <strong>${commission.teacherEarnings} EGP</strong>
                </div>
            </div>
        `;
    }

    function renderLessonForm(request) {
        const details = request.lessonDetails || {};

        return `
            <form class="lesson-details-form"
                  data-id="${escapeHTML(request.id)}">

                <h4>
                    <i class="fa-solid fa-calendar-plus"></i>
                    ${request.status === "accepted"
                        ? "Edit Lesson Details"
                        : "Add Lesson Details"}
                </h4>

                <div class="lesson-form-grid">
                    <div class="lesson-form-group">
                        <label>Lesson Date</label>
                        <input type="date"
                               name="lessonDate"
                               value="${escapeHTML(details.date || "")}"
                               required>
                    </div>

                    <div class="lesson-form-group">
                        <label>Lesson Time</label>
                        <input type="time"
                               name="lessonTime"
                               value="${escapeHTML(details.time || "")}"
                               required>
                    </div>

                    <div class="lesson-form-group">
                        <label>Location</label>
                        <input type="text"
                               name="lessonLocation"
                               placeholder="Enter lesson location"
                               value="${escapeHTML(details.location || "")}">
                    </div>

                    <div class="lesson-form-group">
                        <label>Online Meeting Link</label>
                        <input type="url"
                               name="meetingLink"
                               placeholder="https://example.com"
                               value="${escapeHTML(details.meetingLink || "")}">
                    </div>

                    <div class="lesson-form-group full-width">
                        <label>Additional Notes</label>
                        <textarea name="lessonNotes"
                                  rows="3"
                                  placeholder="Add any instructions or notes for the student...">${escapeHTML(details.notes || "")}</textarea>
                    </div>
                </div>

                <p class="lesson-form-hint">
                    Enter a location for in-person lessons or a meeting link for online lessons.
                </p>

                <div class="lesson-form-actions">
                    <button type="submit"
                            class="save-lesson-details-btn">
                        <i class="fa-solid fa-check"></i>
                        Save Details
                    </button>

                    <button type="button"
                            class="cancel-lesson-details-btn">
                        Cancel
                    </button>
                </div>
            </form>
        `;
    }

    function renderRequests() {
        if (!requestsList) {
            return;
        }

        const allRequests = getTeacherRequests();

        renderStats(allRequests);

        const selectedFilter = requestFilter
            ? requestFilter.value
            : "all";

        const filteredRequests = allRequests.filter(function (request) {
            const status = request.status || "pending";

            return selectedFilter === "all" || status === selectedFilter;
        });

        if (filteredRequests.length === 0) {
            requestsList.innerHTML = "";

            if (emptyRequests) {
                emptyRequests.style.display = "block";

                const heading = emptyRequests.querySelector("h3");
                const paragraph = emptyRequests.querySelector("p");

                if (heading && paragraph) {
                    if (allRequests.length === 0) {
                        heading.textContent = "No Requests Yet";
                        paragraph.textContent =
                            "You haven't received any lesson requests yet. Keep your profile updated to attract students.";
                    } else {
                        heading.textContent = "No Matching Requests";
                        paragraph.textContent =
                            "There are no lesson requests with this status.";
                    }
                }
            }

            return;
        }

        if (emptyRequests) {
            emptyRequests.style.display = "none";
        }

        requestsList.innerHTML = filteredRequests.map(function (request) {
            const status = [
                "pending",
                "accepted",
                "rejected",
                "completed"
            ].includes(request.status) ? request.status : "pending";

            const studentName = request.studentName || "Student";
            const subject = request.subject || teacher.subject || "Not specified";
            const grade = request.grade || "Not specified";
            const lessonType = request.lessonType || "Not specified";
            const preferredDate = formatDate(request.preferredDate);
            const requestDate = formatDate(
                request.createdAt || request.date
            );

            return `
                <article class="teacher-request-card">
                    <div class="teacher-request-header">
                        <div>
                            <h3>${escapeHTML(studentName)}</h3>
                            <span class="teacher-request-subject">
                                ${escapeHTML(subject)}
                            </span>
                        </div>

                        <span class="teacher-request-status ${status}">
                            ${getStatusLabel(status)}
                        </span>
                    </div>

                    <div class="teacher-request-details">
                        <div>
                            <i class="fa-solid fa-graduation-cap"></i>
                            <span>${escapeHTML(grade)}</span>
                        </div>

                        <div>
                            <i class="fa-solid fa-book-open"></i>
                            <span>${escapeHTML(lessonType)}</span>
                        </div>

                        <div>
                            <i class="fa-solid fa-calendar-days"></i>
                            <span>Preferred: ${escapeHTML(preferredDate)}</span>
                        </div>

                        <div>
                            <i class="fa-solid fa-clock"></i>
                            <span>Sent: ${escapeHTML(requestDate)}</span>
                        </div>
                    </div>

                    ${request.message ? `
                        <div class="teacher-request-message">
                            <strong>Student Message</strong>
                            <p>${escapeHTML(request.message)}</p>
                        </div>
                    ` : ""}

                    ${request.updatedAt ? `
                        <div class="teacher-request-updated">
                            Last updated: ${escapeHTML(formatDate(request.updatedAt))}
                        </div>
                    ` : ""}

                    ${status === "accepted" ? `
                        ${renderLessonDetails(request)}

                        <div class="teacher-request-actions">
                            <button type="button"
                                    class="edit-lesson-details-btn"
                                    data-id="${escapeHTML(request.id)}">
                                <i class="fa-solid fa-pen"></i>
                                Edit Lesson Details
                            </button>

                            <button type="button"
                                    class="complete-lesson-btn"
                                    data-id="${escapeHTML(request.id)}">
                                <i class="fa-solid fa-check-double"></i>
                                Mark as Completed
                            </button>
                        </div>
                    ` : ""}

                    ${status === "completed" ? `
                        ${renderLessonDetails(request)}
                        ${renderCommissionDetails(request)}

                        <div class="completed-lesson-label">
                            <i class="fa-solid fa-circle-check"></i>
                            Lesson Completed
                        </div>
                    ` : ""}

                    ${status === "pending" ? `
                        <div class="teacher-request-actions">
                            <button type="button"
                                    class="accept-request-btn"
                                    data-id="${escapeHTML(request.id)}">
                                <i class="fa-solid fa-check"></i>
                                Accept
                            </button>

                            <button type="button"
                                    class="reject-request-btn"
                                    data-id="${escapeHTML(request.id)}">
                                <i class="fa-solid fa-xmark"></i>
                                Reject
                            </button>
                        </div>
                    ` : ""}

                    <div class="lesson-form-container"
                         id="lessonForm-${escapeHTML(request.id)}"></div>
                </article>
            `;
        }).join("");
    }

    function createStudentNotification(request, title, message, icon) {
        if (!request.studentId) {
            return;
        }

        const storageKey = `teacherUpNotifications_student_${request.studentId}`;

        const notifications = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        const notification = {
            id: Date.now(),
            title: title,
            message: message,
            icon: icon,
            date: new Date().toISOString(),
            read: false
        };

        notifications.unshift(notification);

        localStorage.setItem(
            storageKey,
            JSON.stringify(notifications)
        );
    }

    function showLessonForm(requestId) {
        const request = getRequests().find(function (item) {
            return String(item.id) === String(requestId) &&
                String(item.teacherId) === String(teacher.id);
        });

        if (!request) {
            return;
        }

        const formContainer = document.getElementById(
            `lessonForm-${requestId}`
        );

        if (!formContainer) {
            return;
        }

        formContainer.innerHTML = renderLessonForm(request);

        formContainer.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    function updateRequestStatus(requestId, newStatus) {
        const requests = getRequests();

        const request = requests.find(function (item) {
            return String(item.id) === String(requestId) &&
                String(item.teacherId) === String(teacher.id);
        });

        if (!request || request.status !== "pending") {
            return;
        }

        if (newStatus === "accepted") {
            showLessonForm(requestId);
            return;
        }

        if (!confirm("Are you sure you want to reject this lesson request?")) {
            return;
        }

        request.status = "rejected";
        request.updatedAt = new Date().toISOString();

        saveRequests(requests);

        createStudentNotification(
            request,
            "Lesson Request Rejected",
            `${teacher.name || "Your teacher"} rejected your lesson request.`,
            "fa-solid fa-circle-xmark"
        );

        renderRequests();
    }

    function saveLessonDetails(form) {
        const requestId = form.dataset.id;
        const formData = new FormData(form);

        const date = formData.get("lessonDate");
        const time = formData.get("lessonTime");
        const location = formData.get("lessonLocation").trim();
        const meetingLink = formData.get("meetingLink").trim();
        const notes = formData.get("lessonNotes").trim();

        if (!date || !time) {
            alert("Please enter the lesson date and time.");
            return;
        }

        if (!location && !meetingLink) {
            alert("Please enter a lesson location or an online meeting link.");
            return;
        }

        if (meetingLink) {
            try {
                const url = new URL(meetingLink);

                if (url.protocol !== "https:" && url.protocol !== "http:") {
                    alert("Please enter a valid meeting link.");
                    return;
                }
            } catch (error) {
                alert("Please enter a valid meeting link.");
                return;
            }
        }

        const requests = getRequests();

        const request = requests.find(function (item) {
            return String(item.id) === String(requestId) &&
                String(item.teacherId) === String(teacher.id);
        });

        if (!request) {
            return;
        }

        const isNewAcceptance = request.status === "pending";

        if (!isNewAcceptance && request.status !== "accepted") {
            return;
        }

        request.status = "accepted";

        request.lessonDetails = {
            date: date,
            time: time,
            location: location,
            meetingLink: meetingLink,
            notes: notes
        };

        request.updatedAt = new Date().toISOString();

        saveRequests(requests);

        createStudentNotification(
            request,
            isNewAcceptance
                ? "Lesson Request Accepted"
                : "Lesson Details Updated",
            isNewAcceptance
                ? `${teacher.name || "Your teacher"} accepted your request and added the lesson details.`
                : `${teacher.name || "Your teacher"} updated your lesson details.`,
            "fa-solid fa-circle-check"
        );

        renderRequests();
    }

        
    function completeLesson(requestId) {
        const requests = getRequests();

        const request = requests.find(function (item) {
            return String(item.id) === String(requestId) &&
                String(item.teacherId) === String(teacher.id);
        });

        if (!request || request.status !== "accepted") {
            return;
        }

        if (request.commissionDetails) {
            alert("Commission has already been recorded for this lesson.");
            return;
        }

        if (!request.lessonDetails ||
            !request.lessonDetails.date ||
            !request.lessonDetails.time) {
            alert("Please add lesson details first.");
            return;
        }

        if (!confirm("Are you sure this lesson has been completed?")) {
            return;
        }

        const priceValue = request.lessonPrice ??
            request.price ??
            request.teacherPrice ??
            teacher.price;

        const lessonPrice = Number(
            String(priceValue).replace(/,/g, "").replace(/[^\d.]/g, "")
        );

        if (!Number.isFinite(lessonPrice) || lessonPrice <= 0) {
            alert("A valid lesson price is required.");
            return;
        }

        const commissionRate = window.TeacherUpConfig
            ? window.TeacherUpConfig.getCommissionRate()
            : 0.10;

        const commissionAmount = Number(
            (lessonPrice * commissionRate).toFixed(2)
        );

        const teacherEarnings = Number(
            (lessonPrice - commissionAmount).toFixed(2)
        );

        const completedAt = new Date().toISOString();

        const commissionDetails = {
            lessonPrice: lessonPrice,
            commissionRate: commissionRate * 100,
            commissionAmount: commissionAmount,
            teacherEarnings: teacherEarnings
        };

        request.status = "completed";
        request.completedAt = completedAt;
        request.commissionDetails = commissionDetails;
        request.updatedAt = completedAt;

        saveRequests(requests);

        let records = [];

        try {
            records = JSON.parse(
                localStorage.getItem("teacherUpCommissionRecords") || "[]"
            );

            if (!Array.isArray(records)) {
                records = [];
            }
        } catch (error) {
            records = [];
        }

        const alreadyRecorded = records.some(function (record) {
            return String(record.requestId) === String(request.id);
        });

        if (!alreadyRecorded) {
            records.push({
                requestId: request.id,
                teacherId: teacher.id,
                teacherName: teacher.name || "Teacher",
                studentId: request.studentId,
                lessonPrice: lessonPrice,
                commissionRate: commissionRate * 100,
                commissionAmount: commissionAmount,
                teacherEarnings: teacherEarnings,
                commissionDetails: commissionDetails,
                completedAt: completedAt
            });

            localStorage.setItem(
                "teacherUpCommissionRecords",
                JSON.stringify(records)
            );
        }

        createStudentNotification(
            request,
            "Lesson Completed",
            `${teacher.name || "Your teacher"} marked your lesson as completed.`,
            "fa-solid fa-circle-check"
        );

        renderRequests();
    }

    if (requestsList) {
        requestsList.addEventListener("click", function (event) {
            const acceptButton = event.target.closest(".accept-request-btn");
            const rejectButton = event.target.closest(".reject-request-btn");
            const editButton = event.target.closest(".edit-lesson-details-btn");
            const completeButton = event.target.closest(".complete-lesson-btn");
            const cancelFormButton = event.target.closest(".cancel-lesson-details-btn");

            if (acceptButton) {
                updateRequestStatus(acceptButton.dataset.id, "accepted");
            }

            if (rejectButton) {
                updateRequestStatus(rejectButton.dataset.id, "rejected");
            }

            if (editButton) {
                showLessonForm(editButton.dataset.id);
            }

            if (completeButton) {
                completeLesson(completeButton.dataset.id);
            }

            if (cancelFormButton) {
                const formContainer = cancelFormButton.closest(
                    ".lesson-form-container"
                );

                if (formContainer) {
                    formContainer.innerHTML = "";
                }
            }
        });

        requestsList.addEventListener("submit", function (event) {
            const form = event.target.closest(".lesson-details-form");

            if (!form) {
                return;
            }

            event.preventDefault();

            if (!form.reportValidity()) {
                return;
            }

            saveLessonDetails(form);
        });
    }

    if (requestFilter) {
        requestFilter.addEventListener("change", renderRequests);
    }

    window.addEventListener("storage", function (event) {
        if (event.key === "teacherUpLessonRequests" ||
            event.key === "teacherUpCommissionRecords") {
            renderRequests();
        }
    });

    renderRequests();
});

