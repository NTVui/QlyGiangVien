const Khoa = require("../../models/khoa-model")
const systemConfig = require('../../config/system')
const searchHelper = require("../../helpers/search");
const paginationHelper = require("../../helpers/pagination");
const createTreeHelper = require("../../helpers/createTree")
// [GET] /admin/khoa
module.exports.index = async (req,res) =>{
    
  let find = {
    deleted: false,
  }

  if (req.query.status) {
    find.status = req.query.status
  }
  //Pagination
  const countKhoa = await Khoa.countDocuments(find)
  let objectPagination = paginationHelper(
    {
      currentPage: 1,
      limitItems: 4,
    },
    req.query,
    countKhoa,
  )
  //End Pagination
  
  //Search
  const objectSearch = searchHelper(req.query)
  if (objectSearch.regex) {
    find.title = objectSearch.regex
  }
  //End Search

  const khoa = await Khoa.find(find)
  .limit(objectPagination.limitItems)
  .skip(objectPagination.skip)
  
    res.render('admin/pages/khoa/index', {
    pageTitle: 'Trang quản lí khoa',
    khoa: khoa,
    keyword: objectSearch.keyword,
    pagination: objectPagination,
    currentUrl: req.originalUrl 
  })
}

// [GET] /admin/khoa/detail/:id
module.exports.detail = async (req, res) => {
  try {
    const find = {
      deleted: false,
      _id: req.params.id,
    };
    const khoa = await Khoa.findOne(find);

    res.render("admin/pages/khoa/detail", {
      pageTitle: khoa.title, // [SỬA] Lấy tên khoa làm tiêu đề
      khoa: khoa,
    });
  } catch (error) {
    req.flash("error", "Không tìm thấy khoa!");
    res.redirect(`${systemConfig.prefixAdmin}/khoa`);
  }
};

// [PATCH] /admin/khoa/change-status/:status/:id
module.exports.changeStatus = async (req, res) => {
  try {
    const id = req.params.id;
    const status = req.params.status;
    await Khoa.updateOne(
      { _id: id },
      {
        status: status,
      }
    );
    req.flash("success", "Thành công!");
    const redirectUrl = req.get("Referer");
    res.redirect(redirectUrl);
  } catch (error) {
    console.log("LỖI KHI CẬP NHẬT TRẠNG THÁI:", error);
    req.flash("error", "Lỗi! Cập nhật trạng thái thất bại.");
    res.redirect(`${systemConfig.prefixAdmin}/khoa`);
  }
};

// [DELETE] /admin/khoa/delete/:id
module.exports.deleteItem = async (req, res) => {
  const id = req.params.id.trim();

  await Khoa.deleteOne({ _id: id });

  const redirectUrl = req.get("Referer");
  res.redirect(redirectUrl);
};

// [GET] /admin/khoa/create
module.exports.create = (req, res) => {
  res.render("admin/pages/khoa/create", {
    pageTitle: "Thêm mới khoa",
  });
};

// [POST] /admin/khoa/create
module.exports.createPost = async (req, res) => {
  
  if (req.body.position == '') {
    const countKhoa = await Khoa.countDocuments()
    req.body.position = countKhoa + 1
  } else {
    req.body.position = parseInt(req.body.position)
  }

  const record = new Khoa(req.body)
  await record.save()
  
  res.redirect(`${systemConfig.prefixAdmin}/khoa`)
}

//[GET] /admin/khoa/edit/:id
module.exports.edit = async (req, res) => {
  try {
    const id = req.params.id
    const data = await Khoa.findOne({
      _id: id,
      deleted: false
    })

    res.render('admin/pages/khoa/edit', {
        pageTitle: 'Chỉnh sửa khoa',
        data: data
    
  })
  } catch (error) {
    res.redirect(`${systemConfig.prefixAdmin}/khoa`)
  }

}

// [PATCH] /admin/khoa/edit/:id
module.exports.editPatch = async (req, res) => {
  const id = req.params.id;

  
  if (req.body.position && req.body.position.trim() !== "") {
    req.body.position = parseInt(req.body.position);
  } else {
    delete req.body.position;
  }

  if (req.body.clearThumbnail === "true") {
    req.body.thumbnail = "";
  }
  delete req.body.clearThumbnail;

  try {
    await Khoa.updateOne({ _id: id }, req.body);
    req.flash("success", "Chỉnh sửa thành công!");
  } catch (error) {
    console.error("LỖI KHI CẬP NHẬT:", error); // Log lỗi chi tiết
    req.flash("error", "Cập nhật thất bại!");
  }

  res.redirect(`${systemConfig.prefixAdmin}/khoa/edit/${id}`);
};



