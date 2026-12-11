document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const teacherId = Number(params.get("id"));

    const teachers = JSON.parse(localStorage.getItem("teacherUpTeacherAccounts")) || [];

    const teacher = teachers.find(function (item) {
        return item.id === teacherId;
    });

    const profileContent = document.getElementById("profileContent");
    const profileNotFound = document.getElementById("profileNotFound");

    if (!teacher) {
        profileNotFound.hidden = false;
        return;
    }

    profileContent.hidden = false;

    function setText(id, value) {
        document.getElementById(id).textContent = value || "-";
    }

    const initials = teacher.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(function (word) {
            return word.charAt(0).toUpperCase();
        })
        .join("");

    setText("teacherInitials", initials || "T");
    setText("teacherName", teacher.name);
    setText("teacherSubject", teacher.subject);
    setText("teacherLocation", teacher.location);
    setText("teacherDescription", teacher.description);
    setText("detailSubject", teacher.subject);
    setText("teacherExperience", teacher.experience);
    setText("teacherGrades", Array.isArray(teacher.grade) ? teacher.grade.join(", ") : teacher.grade);
    setText("teacherMethods", Array.isArray(teacher.teachingType) ? teacher.teachingType.join(", ") : teacher.teachingType);
    setText("teacherPrice", teacher.price);
    setText("teacherEmail", teacher.email);
    setText("teacherPhone", teacher.phone);

    document.getElementById("contactTeacherBtn").addEventListener("click", function () {
        window.location.href = `mailto:${encodeURIComponent(teacher.email)}?subject=${encodeURIComponent("Lesson Inquiry")}`;
    });
});