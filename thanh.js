// ===============================
// DỮ LIỆU NHÂN VIÊN
// ===============================
let employees = JSON.parse(localStorage.getItem('employees')) || [];
let currentEditId = null;

// Hàm hiển thị danh sách nhân viên
function displayEmployees() {
  const empTable = document.getElementById('empTable');
  if (!empTable) return;

  empTable.innerHTML = employees.map(emp => `
    <tr>
      <td>${emp.name}</td>
      <td>${emp.department}</td>
      <td>${emp.position}</td>
      <td>${emp.startDate}</td>
    </tr>
  `).join('');
}

// ===============================
// SAU KHI TẢI TRANG (DOMContentLoaded)
// ===============================
document.addEventListener('DOMContentLoaded', function () {

  // ===== Hiển thị danh sách nhân viên =====
  displayEmployees();

  // ===== Nút đăng xuất =====
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      Swal.fire({
        title: 'Đăng xuất?',
        text: 'Bạn có chắc chắn muốn đăng xuất không?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Đăng xuất',
        cancelButtonText: 'Hủy'
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            icon: 'success',
            title: 'Đã đăng xuất!',
            text: 'Bạn đã đăng xuất thành công. Hẹn gặp lại!',
            timer: 1500,
            showConfirmButton: false
          });
          setTimeout(() => {
            window.location.href = 'login.html';
          }, 1500);
        }
      });
    });
  }

  // ===== Nút bật/tắt chế độ tối =====
  const darkToggle = document.getElementById("darkToggle");
  if (darkToggle) {
    const body = document.body;
    const icon = darkToggle.querySelector("i");

    // Kiểm tra trạng thái đã lưu
    if (localStorage.getItem("theme") === "dark") {
      body.classList.add("dark");
      icon.classList.replace("fa-moon", "fa-sun");
    } else {
      icon.classList.replace("fa-sun", "fa-moon");
    }

    // Khi click nút
    darkToggle.addEventListener("click", function () {
      body.classList.toggle("dark");
      const isDark = body.classList.contains("dark");

      // Đổi icon
      icon.classList.toggle("fa-sun", isDark);
      icon.classList.toggle("fa-moon", !isDark);

    });
  }

  // ===== Đánh dấu trang hiện tại trong sidebar =====
  const links = document.querySelectorAll('.sidebar ul li a');
  const currentPage = window.location.pathname.split('/').pop();
  links.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.parentElement.classList.add('active');
    } else {
      link.parentElement.classList.remove('active');
    }
  });

});
