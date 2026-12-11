
window.TeacherUpConfig = {
    defaultCommissionRate: 0.10,

    getCommissionRate: function () {
        const savedRate = localStorage.getItem("teacherUpCommissionRate");

        if (savedRate === null) {
            return this.defaultCommissionRate;
        }

        const rate = Number(savedRate);

        if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
            return this.defaultCommissionRate;
        }

        return rate / 100;
    },

    calculateCommission: function (price) {
        return Number(price) * this.getCommissionRate();
    },

    calculateTeacherEarnings: function (price) {
        return Number(price) - this.calculateCommission(price);
    }
};
