
const teachers = [
    {
        id: 1,
        name: "Ahmed Mohamed",
        subject: "Mathematics",
        grade: ["Preparatory", "Secondary"],
        teachingType: ["Online", "Offline"],
        price: 150,
        location: "Mansoura",
        rating: 4.8,
        reviews: 24,
        experience: 5,
        image: "teacher-2.jpg",
        description: "Mathematics teacher focused on simplifying complex concepts."
    },
    {
        id: 2,
        name: "Mohamed Ali",
        subject: "Physics",
        grade: ["Secondary"],
        teachingType: ["Online"],
        price: 120,
        location: "Mansoura",
        rating: 4.7,
        reviews: 18,
        experience: 3,
        image: "teacher-1.jpg",
        description: "Physics teacher using practical examples to explain lessons."
    },
    {
        id: 3,
        name: "Sarah Hassan",
        subject: "English",
        grade: ["Primary", "Preparatory"],
        teachingType: ["Online", "Offline"],
        price: 100,
        location: "Mansoura",
        rating: 4.9,
        reviews: 32,
        experience: 4,
        image: "teacher-3.jpg",
        description: "English teacher helping students improve language skills."
    },
    {
        id: 4,
        name: "Omar Khaled",
        subject: "Chemistry",
        grade: ["Secondary"],
        teachingType: ["Online", "Offline"],
        price: 200,
        location: "Mansoura",
        rating: 4.6,
        reviews: 15,
        experience: 6,
        image: "teacher-6.jpg",
        description: "Chemistry teacher specializing in understanding and practice."
    },
    {
        id: 5,
        name: "Mariam Ibrahim",
        subject: "Biology",
        grade: ["Preparatory", "Secondary"],
        teachingType: ["Online"],
        price: 180,
        location: "Mansoura",
        rating: 4.8,
        reviews: 21,
        experience: 2,
        image: "teacher-4.jpg",
        description: "Biology teacher presenting lessons with clear visual explanations."
    },
    {
        id: 6,
        name: "Youssef Adel",
        subject: "Arabic",
        grade: ["Primary", "Preparatory"],
        teachingType: ["Online", "Offline"],
        price: 90,
        location: "Mansoura",
        rating: 4.5,
        reviews: 12,
        experience: 2,
        image: "teacher-5.jpg",
        description: "Arabic teacher focused on grammar, reading and writing."
    }
];

const demoTeacherAccounts = [
    {
        id: 1,
        email: "ahmed.demo@teacherup.com",
        password: "Demo@123"
    },
    {
        id: 2,
        email: "mohamed.demo@teacherup.com",
        password: "Demo@123"
    },
    {
        id: 3,
        email: "sarah.demo@teacherup.com",
        password: "Demo@123"
    },
    {
        id: 4,
        email: "omar.demo@teacherup.com",
        password: "Demo@123"
    },
    {
        id: 5,
        email: "mariam.demo@teacherup.com",
        password: "Demo@123"
    },
    {
        id: 6,
        email: "youssef.demo@teacherup.com",
        password: "Demo@123"
    }
];

const registeredTeacherAccounts = JSON.parse(
    localStorage.getItem("teacherUpTeacherAccounts") || "[]"
);

const registeredTeachers = registeredTeacherAccounts.map(function (teacher) {
    return {
        ...teacher,
        isRegistered: true,
        rating: 0,
        reviews: 0,
        image: teacher.image || "default-teacher.png",
        grade: Array.isArray(teacher.grade) ? teacher.grade : [teacher.grade],
        teachingType: Array.isArray(teacher.teachingType)
            ? teacher.teachingType
            : [teacher.teachingType]
    };
});

teachers.push(
    ...registeredTeachers.filter(function (registeredTeacher) {
        return !teachers.some(function (teacher) {
            return String(teacher.id) === String(registeredTeacher.id);
        });
    })
);
