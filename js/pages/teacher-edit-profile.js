document.addEventListener("DOMContentLoaded", function () {
    const teacher = JSON.parse(localStorage.getItem("teacherUpCurrentTeacher"));

    if (!teacher) {
        window.location.href = "login.html";
        return;
    }

    const form = document.getElementById("teacherEditForm");
    const message = document.getElementById("formMessage");
    const description = document.getElementById("description");
    const charCount = document.getElementById("charCount");

    const fields = [
        "name",
        "email",
        "phone",
        "location",
        "subject",
        "experience",
        "price",
        "grade",
        "description"
    ];

    fields.forEach(function (field) {
        document.getElementById(field).value = teacher[field] || "";
    });

    const teachingTypes = Array.isArray(teacher.teachingType)
        ? teacher.teachingType
        : [teacher.teachingType];

    document.querySelectorAll('input[name="teachingType"]').forEach(function (checkbox) {
        checkbox.checked = teachingTypes.includes(checkbox.value);
    });

    charCount.textContent = description.value.length;

    description.addEventListener("input", function () {
        charCount.textContent = description.value.length;
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const updatedTeacher = {
            ...teacher,
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim().toLowerCase(),
            phone: document.getElementById("phone").value.trim(),
            location: document.getElementById("location").value.trim(),
            subject: document.getElementById("subject").value,
            experience: document.getElementById("experience").value,
            price: Number(document.getElementById("price").value),
            grade: [document.getElementById("grade").value],
            teachingType: Array.from(
                document.querySelectorAll('input[name="teachingType"]:checked')
            ).map(function (checkbox) {
                return checkbox.value;
            }),
            description: description.value.trim()
        };

        if (updatedTeacher.name.length < 3) {
            showMessage("Please enter a valid full name.");
            return;
        }

        if (updatedTeacher.phone.length < 8) {
            showMessage("Please enter a valid phone number.");
            return;
        }

        if (updatedTeacher.location.length < 2) {
            showMessage("Please enter a valid city.");
            return;
        }

        if (updatedTeacher.price <= 0 || !Number.isFinite(updatedTeacher.price)) {
            showMessage("Please enter a valid session price.");
            return;
        }

        if (updatedTeacher.teachingType.length === 0) {
            showMessage("Please select at least one teaching method.");
            return;
        }

        if (updatedTeacher.description.length < 30) {
            showMessage("About Me must contain at least 30 characters.");
            return;
        }

        const teachers = JSON.parse(localStorage.getItem("teacherUpTeacherAccounts")) || [];
        const students = JSON.parse(localStorage.getItem("teacherUpStudents")) || [];

        const emailExists = [...teachers, ...students].some(function (account) {
            return account.email.toLowerCase() === updatedTeacher.email &&
                account.id !== teacher.id;
        });

        if (emailExists) {
            showMessage("This email is already registered.");
            return;
        }

        const updatedTeachers = teachers.map(function (account) {
            return account.id === teacher.id ? updatedTeacher : account;
        });

        localStorage.setItem("teacherUpTeacherAccounts", JSON.stringify(updatedTeachers));
        localStorage.setItem("teacherUpCurrentTeacher", JSON.stringify(updatedTeacher));

        message.className = "form-message success";
        message.textContent = "Your profile has been updated successfully.";

        setTimeout(function () {
            window.location.href = "teacher-dashboard.html";
        }, 1000);
    });

    function showMessage(text) {
        message.className = "form-message error";
        message.textContent = text;
    }
});


