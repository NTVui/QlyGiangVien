document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      // Thêm/xóa class vào thẻ <body> để điều khiển toàn cục
      if (window.innerWidth > 768) {
        document.body.classList.toggle("sidebar-collapsed");
      } else {
        document.body.classList.toggle("sidebar-open");
      }
    });
  }
});

//Phải nhớ khi document.querySelected thì lấy ra phải console thử
const buttons = document.querySelectorAll("[buttonStatus]");

if (buttons.length > 0) {
  let url = new URL(window.location.href);
  //console.log(url);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const status = button.getAttribute("buttonStatus");
      //console.log(status);
      if (status) {
        url.searchParams.set("status", status);
      } else {
        url.searchParams.delete("status");
      }

      // console.log(url.href);
      window.location.href = url.href;
    });
  });
}

//Form Search
const formSearch = document.querySelector("#form-search");
if (formSearch) {
  let url = new URL(window.location.href);
  formSearch.addEventListener("submit", (e) => {
    e.preventDefault();
    const keyword = e.target.elements.keyword.value;
    if (keyword) {
      url.searchParams.set("keyword", keyword);
    } else {
      url.searchParams.delete("keyword");
    }
    window.location.href = url.href;
    //console.log(e.target.elements.keyword.value);
  });
}

//Pagination
const buttonPagination = document.querySelectorAll("[button-pagination]");
if (buttonPagination) {
  let url = new URL(window.location.href);
  buttonPagination.forEach((button) => {
    button.addEventListener("click", () => {
      const page = button.getAttribute("button-pagination");
      url.searchParams.set("page", page);

      window.location.href = url.href;
    });
  });
}



//Show Alert
const showAlert = document.querySelector("[show-alert]");
if (showAlert) {
  const time = parseInt(showAlert.getAttribute("data-time"));
  const closeAlert = showAlert.querySelector("[close-alert]");

  setTimeout(() => {
    showAlert.classList.add("alert-hidden");
  }, time);

  closeAlert.addEventListener("click", () => {
    showAlert.classList.add("alert-hidden");
  });
}

//Upload Image
const uploadImage = document.querySelector("[upload-image]");
if (uploadImage) {
  
  const uploadImageInput = document.querySelector("[upload-image-input]");
  const uploadImagePreview = document.querySelector("[upload-image-preview]");
  const clearThumbnailInput = uploadImage.querySelector("input[name='clearThumbnail']");

  uploadImageInput.addEventListener("change", (e) => {
    //e luôn trả ra object, trong object luôn có key là target
    //e.target chính là ô input uploadImageInput
    const file = e.target.files[0];
    if (file) {
      uploadImagePreview.src = URL.createObjectURL(file);
      if(clearThumbnailInput) {
      clearThumbnailInput.value = "false";
    }
    }
  });
  const uploadImageRemove = document.querySelector("[upload-image-remove]")
  //console.log(uploadImageRemove)
  uploadImageRemove.addEventListener("click", ()=>{
    uploadImageInput.value = ""
    uploadImagePreview.src=""
    if(clearThumbnailInput) {
      clearThumbnailInput.value = "true";
    }
  })
}

