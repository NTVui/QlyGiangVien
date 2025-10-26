const systemConfig = require("../../config/system");
const dashboardRoutes = require("./dashboard-route");
const teacherRoutes = require("./teacher-route");
const khoaRoutes = require("./khoa-route");




module.exports = (app) => {
    const PATH_ADMIN = systemConfig.prefixAdmin;
    app.use(PATH_ADMIN + '/dashboard', dashboardRoutes);
    app.use(PATH_ADMIN + '/teacher', teacherRoutes);
    app.use(PATH_ADMIN + '/khoa' , khoaRoutes);

}