$(function () {
  // === KHỞI TẠO BẢNG CHẤM CÔNG ===
  const tableChamCong = $('#tableChamCong').DataTable({
    dom: 'Bfrtip',
    searching: true,
    info: false,
    paging: true,
    buttons: [
      { extend: 'excelHtml5', text: '📗 Xuất Excel' },
      { extend: 'pdfHtml5', text: '📕 Xuất PDF' },
      { extend: 'print', text: '🖨️ In' }
    ],
  });

  // === THÊM DỮ LIỆU CHẤM CÔNG ===
  $('#formChamCong').on('submit', function (e) {
    e.preventDefault();

    const maNV = $('#maNV').val();
    const hoTen = $('#hoTen').val();
    const luongCB = parseFloat($('#luongCB').val());
    const soNgay = parseInt($('#soNgay').val());
    const thuong = parseFloat($('#thuong').val());
    const phat = parseFloat($('#phat').val());
    const tongLuong = luongCB * soNgay / 26 + thuong - phat;

    tableChamCong.row.add([
      maNV, hoTen, luongCB.toLocaleString(), soNgay, thuong.toLocaleString(), phat.toLocaleString(), tongLuong.toLocaleString()
    ]).draw();

    this.reset();

    Swal.fire({
      icon: 'success',
      title: 'Đã thêm!',
      text: 'Nhân viên đã được thêm vào bảng chấm công.',
      timer: 1500,
      showConfirmButton: false
    });
  });

  /// Dark mode
  const darkToggle = document.getElementById("darkToggle");
  darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const icon = darkToggle.querySelector("i");
  icon.classList.toggle("fa-moon");
  icon.classList.toggle("fa-sun");
});

  // === ĐĂNG XUẤT ===
  $('#logoutBtn').on('click', function () {
    Swal.fire({
      title: 'Đăng xuất?',
      text: 'Bạn có chắc muốn đăng xuất không?',
      icon: 'question',
      showCancelButton: true,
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
          // Chuyển về trang đăng nhập (ví dụ: login.html)
          window.location.href = 'login.html';
        }, 1500);
      }
    });
  });
});
$(document).ready(function () {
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
