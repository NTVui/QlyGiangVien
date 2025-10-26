const mongoose = require("mongoose");
const slug = require('mongoose-slug-updater');
mongoose.plugin(slug);

const KhoaSchema = new mongoose.Schema({
    title: String,
    description: String,
    thumbnail: String,
    status: String,
    viTri: String,
    position: Number,
    email: String,
    slug: { 
        type: String, 
        slug: "title",
        unique: true
    },
    deleted: {
        type: Boolean,
        default: false
    },
    deleteAt: Date
}, {
    timestamps: true
});
// - tên để file khác gọi được - tên schema - tên collection trong mongodb
const Khoa = mongoose.model("Khoa",KhoaSchema, "khoa");

module.exports = Khoa;