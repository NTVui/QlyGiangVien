const mongoose = require("mongoose");
const slug = require('mongoose-slug-updater');
mongoose.plugin(slug);

const teacherSchema = new mongoose.Schema({
    title: String,
    khoa_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Khoa",
    },
    description: String,
    thumbnail: String,
    status: String,
    position: Number,
    slug: { 
        type: String, 
        slug: "title",
        unique: true
    },
    deleted: {
        type: Boolean,
        default: false
    },
    //quy mô lớn thì dùng [], ít tài khoản thì ko cần

}, {
    timestamps: true
});
const Teacher = mongoose.model("Teacher",teacherSchema, "teacher");

module.exports = Teacher;