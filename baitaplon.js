$(function () {
  // ==========================
  // KHỞI TẠO BẢNG
  // ==========================
  const table = $('#tableBaoCao').DataTable({
    dom: 'Bfrtip',
    searching: true, // BẬT tìm kiếm để lọc hoạt động
    info: false,
    buttons: [
      { extend: 'excelHtml5', text: '📗 Xuất Excel' },
      { extend: 'pdfHtml5', text: '📕 Xuất PDF' },
      { extend: 'print', text: '🖨️ In Báo Cáo' }
    ],
  });

  // ==========================
  // LỌC PHÒNG BAN + CHỨC VỤ
  // ==========================
  $('#filterPhongBan, #filterChucVu').on('change', function () {
    const phongban = $('#filterPhongBan').val();
    const chucvu = $('#filterChucVu').val();

    table
      .column(2) // Cột Phòng Ban
      .search(phongban)
      .column(3) // Cột Chức Vụ
      .search(chucvu)
      .draw();
  });

  // ==========================
  // TÌM KIẾM
  // ==========================
  $('#searchInput').on('keyup', function () {
    table.search(this.value).draw();
  });

  // ==========================
  // DARK MODE
  // ==========================
  const darkToggle = document.getElementById("darkToggle");
  const icon = darkToggle.querySelector("i");

  // Load theme cũ (nếu có)
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  }

  // Sự kiện click
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
      localStorage.setItem("theme", "dark");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
      localStorage.setItem("theme", "light");
    }
  });

  // ==========================
  // ĐĂNG XUẤT
  // ==========================
  $('#logoutBtn').on('click', function () {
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
          text: 'Bạn đã đăng xuất thành công.',
          timer: 1500,
          showConfirmButton: false
        });
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 1500);
      }
    });
  });
});
