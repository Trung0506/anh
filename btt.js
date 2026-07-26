// Hàm chạy khi trang được tải xong (onload)
function upDateGallery() {
  console.log("Trang đã được tải hoàn tất!");
  addTabIndex();
}

// Hàm tự động thêm thuộc tính tabindex cho các figure/image
function addTabIndex() {
  const figures = document.querySelectorAll("figure");
  for (let i = 0; i < figures.length; i++) {
    figures[i].setAttribute("tabindex", "0");
    console.log("Đã thêm tabindex = 0 cho phần tử figure thứ " + (i + 1));
  }
}

// Hàm thay đổi nội dung/hiển thị khi di chuột hoặc focus
function upDate(previewPic) {
  console.log("Sự kiện kích hoạt: Hiển thị ảnh");
  console.log("Nguồn ảnh: " + previewPic.src);
  console.log("Văn bản thay thế (alt): " + previewPic.alt);

  // Thay đổi văn bản hiển thị phía trên
  document.getElementById("image").innerHTML = previewPic.alt;

  // (Tùy chọn) Thay đổi nền hoặc hiệu ứng CSS
  previewPic.style.border = "2px solid #007BFF";
}

// Hàm khôi phục lại trạng thái ban đầu khi rời chuột hoặc blur
function unDo() {
  console.log("Sự kiện kích hoạt: Khôi phục trạng thái ban đầu");

  // Khôi phục văn bản mặc định
  document.getElementById("image").innerHTML =
    "Di chuột qua hoặc dùng bàn phím để chọn một ảnh bên dưới.";

  // Khôi phục viền cho tất cả các ảnh
  const images = document.querySelectorAll(".gallery img");
  for (let i = 0; i < images.length; i++) {
    images[i].style.border = "2px solid #ccc";
  }
}
