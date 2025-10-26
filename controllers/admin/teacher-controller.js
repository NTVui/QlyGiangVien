const Teacher = require('../../models/teacher-model')
const searchHelper = require('../../helpers/search')
const paginationHelper = require('../../helpers/pagination')
const systemConfig = require('../../config/system')
const Khoa = require("../../models/khoa-model")
const createTreeHelper = require("../../helpers/createTree")


// [GET] /admin/teacher
module.exports.index = async (req,res) =>{
    
  let find = {
    deleted: false,
  }

  if (req.query.status) {
    find.status = req.query.status
  }


  //Pagination
  const countTeacher = await Teacher.countDocuments(find)
  let objectPagination = paginationHelper(
    {
      currentPage: 1,
      limitItems: 4,
    },
    req.query,
    countTeacher,
  )
  //End Pagination
  
  //Search
  const objectSearch = searchHelper(req.query)
  if (objectSearch.regex) {
    find.title = objectSearch.regex
  }
  //End Search

  const teacher = await Teacher.find(find)
  .limit(objectPagination.limitItems)
  .skip(objectPagination.skip)
  .populate("khoa_id", "title") 
    res.render('admin/pages/teacher/index', {
    pageTitle: 'Trang quản lí giáo viên',
    teacher: teacher,
    keyword: objectSearch.keyword,
    pagination: objectPagination,
    currentUrl: req.originalUrl 
  })
}

// [PATCH] /admin/products/change-status/:status/:id'
module.exports.changeStatus = async (req, res) => {
  const status = req.params.status
  const id = req.params.id

  await Teacher.updateOne({ _id: id }, {
    status: status,
  })
  //res.send(`${status} - ${id}`);
  req.flash('success', 'Thành công!')
  const redirectUrl = req.get('Referer') || '/admin/khoa'
  res.redirect(redirectUrl)
}

// [DELETE] /admin/products/delete/:id
module.exports.deleteItem = async (req, res) => {
  const id = req.params.id.trim()

  await Teacher.updateOne(
    { _id: id }, 
    { 
      deleted: true,
      
    })

  const redirectUrl = req.get('Referer') || '/admin/teacher'
  res.redirect(redirectUrl)
}

// [GET] /admin/khoa/create
module.exports.create = async (req, res) => {

  const khoa = await Khoa.find({
      deleted: false,
      status: "active"
    }).select("title"); // Chỉ lấy tên để tối ưu
  res.render('admin/pages/teacher/create', {
    pageTitle: 'Thêm mới giáo viên',
    khoa: khoa
  })
}

// [POST] /admin/khoa/create
module.exports.createPost = async (req, res) => {

  if (req.body.position == '') {
    const countTeacher = await Teacher.countDocuments()
    req.body.position = countTeacher + 1
  } else {
    req.body.position = parseInt(req.body.position)
  }
  
  const teacher = new Teacher(req.body)
  await teacher.save()
  
  res.redirect(`${systemConfig.prefixAdmin}/teacher`)
}

// [GET] /admin/teacher/edit/:id
module.exports.edit = async (req, res) => {
  try {
    const id = req.params.id;

    // 1. Lấy thông tin giáo viên cần sửa
    const teacher = await Teacher.findOne({
      _id: id,
      deleted: false,
    });

    // 2. Lấy tất cả các khoa để cho người dùng chọn
    const khoa = await Khoa.find({ deleted: false });

    // 3. Render ra đúng file view của teacher và truyền tất cả dữ liệu vào
    res.render("admin/pages/teacher/edit", {
      pageTitle: "Chỉnh sửa thông tin giáo viên",
      teacher: teacher, // <-- Truyền giáo viên cần sửa
      khoa: khoa  // <-- Truyền danh sách khoa
    });

  } catch (error) {
    req.flash("error", "Không tìm thấy dịch vụ!");
    res.redirect(`${systemConfig.prefixAdmin}/teacher`);
  }
};

// [PATCH] /admin/products/edit/:id
module.exports.editPatch = async (req, res) => {
  const id = req.params.id
  if (req.body.position && req.body.position.trim() !== "") {
    req.body.position = parseInt(req.body.position);
  } else {
    // Nếu người dùng xóa trắng ô position, ta loại bỏ nó khỏi object cập nhật
    // để Mongoose không cố gắng lưu giá trị rỗng/NaN
    delete req.body.position;
  }

  // Xử lý việc upload/xóa ảnh
  // Nếu người dùng upload file mới, middleware uploadCloud đã thêm req.body.thumbnail
  // Nếu người dùng bấm "Xóa ảnh", client sẽ gửi lên clearThumbnail = "true"
  if (req.body.clearThumbnail === "true") {
    req.body.thumbnail = "";
  }
  delete req.body.clearThumbnail;

  try {
    await Teacher.updateOne({ _id: id }, req.body);
    req.flash("success", "Chỉnh sửa thành công!");
  } catch (error) {
    console.error("LỖI KHI CẬP NHẬT:", error); 
    req.flash("error", "Cập nhật thất bại!");
  }
  const redirectUrl = req.get('Referer')
  res.redirect(redirectUrl)
}

// [GET] /admin/teacher/detail/:id
module.exports.detail = async (req, res) => {
  try {
    const find = {
      deleted: false,
      _id: req.params.id,
    }
    const teacher = await Teacher.findOne(find).populate("khoa_id");
    res.render('admin/pages/teacher/detail', {
      pageTitle: teacher.title,
      teacher: teacher,
    })
  } catch (error) {
    res.redirect(`${systemConfig.prefixAdmin}/teacher`)
  }
}
