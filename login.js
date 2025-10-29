$(document).ready(function () {
  $("#loginBtn").click(function () {
    const username = $("#username").val().trim();
    const password = $("#password").val().trim();

    if (username === "" || password === "") {
      Swal.fire({
        icon: "warning",
        title: "Thiếu thông tin",
        text: "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu!",
      });
      return;
    }

    // ✅ Kiểm tra tài khoản (có thể thay bằng dữ liệu thật sau này)
    if (username === "admin" && password === "123") {
      // ✅ Lưu trạng thái đăng nhập
      sessionStorage.setItem("loggedIn", "true");

      Swal.fire({
        icon: "success",
        title: "Đăng nhập thành công!",
        text: "Chuyển đến trang chủ...",
        showConfirmButton: false,
        timer: 1500,
      });

      // ✅ Chuyển đến trang chủ sau khi đăng nhập
      setTimeout(() => {
        window.location.href = "hieu.html"; // Trang chủ của bạn
      }, 1500);
    } else {
      Swal.fire({
        icon: "error",
        title: "Sai thông tin đăng nhập",
        text: "Tên đăng nhập hoặc mật khẩu không đúng!",
      });
    }
  });
});
