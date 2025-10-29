// auth.js
document.addEventListener("DOMContentLoaded", function () {
  // Nếu chưa đăng nhập thì chuyển về trang login
  if (sessionStorage.getItem("loggedIn") !== "true") {
    Swal.fire({
      icon: "warning",
      title: "⚠️ Vui lòng đăng nhập",
      text: "Bạn cần đăng nhập để truy cập hệ thống!",
      confirmButtonText: "Đồng ý"
    }).then(() => {
      window.location.href = "login.html";
    });
    return;
  }

  // Đăng xuất
  window.logout = function () {
    sessionStorage.removeItem("loggedIn");
    Swal.fire({
      icon: "success",
      title: "✅ Đã đăng xuất",
      text: "Bạn đã thoát khỏi hệ thống.",
      showConfirmButton: false,
      timer: 1500
    });
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  };
});
