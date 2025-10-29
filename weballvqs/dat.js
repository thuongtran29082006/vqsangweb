// === QUẢN LÝ PHÒNG BAN ===

// ==== LẤY PHẦN TỬ ====
const form = document.querySelector("#departmentForm");
const maPhongInput = document.querySelector("#maPhong");
const tenPhongInput = document.querySelector("#tenPhong");
const tableBody = document.querySelector("#departmentList");
const searchInput = document.querySelector("#searchPhongBan");

// ==== DỮ LIỆU MẪU ====
let departments = JSON.parse(localStorage.getItem("departments")) || [
  { ma: "IT01", ten: "Phòng CNTT" },
  { ma: "KT02", ten: "Phòng Kế Toán" }
];

// ==== HIỂN THỊ DANH SÁCH ====
function renderDepartments(list = departments) {
  tableBody.innerHTML = "";
  list.forEach((dep, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${dep.ma}</td>
      <td>${dep.ten}</td>
      <td>
        <i class="fa-solid fa-pen edit" data-index="${index}" style="cursor:pointer;"></i>
        <i class="fa-solid fa-trash delete" data-index="${index}" style="cursor:pointer; margin-left:10px; color:red;"></i>
      </td>
    `;
    tableBody.appendChild(row);
  });
  localStorage.setItem("departments", JSON.stringify(departments));
}

// ==== THÊM / SỬA PHÒNG BAN ====
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const ma = maPhongInput.value.trim();
  const ten = tenPhongInput.value.trim();

  if (!ma || !ten) {
    alert("⚠️ Vui lòng nhập đầy đủ thông tin.");
    return;
  }

  const existingIndex = departments.findIndex((d) => d.ma === ma);

  if (existingIndex >= 0) {
    departments[existingIndex].ten = ten;
    alert("✅ Đã cập nhật phòng ban!");
  } else {
    departments.push({ ma, ten });
    alert("✅ Thêm phòng ban thành công!");
  }

  form.reset();
  renderDepartments();
});

// ==== XOÁ / SỬA ====
tableBody.addEventListener("click", (e) => {
  const index = e.target.dataset.index;

  if (e.target.classList.contains("delete")) {
    if (confirm("Bạn có chắc muốn xoá phòng ban này?")) {
      departments.splice(index, 1);
      renderDepartments();
    }
  }

  if (e.target.classList.contains("edit")) {
    const dep = departments[index];
    maPhongInput.value = dep.ma;
    tenPhongInput.value = dep.ten;
  }
});

// ==== TÌM KIẾM ====
searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = departments.filter(
    (dep) =>
      dep.ma.toLowerCase().includes(keyword) ||
      dep.ten.toLowerCase().includes(keyword)
  );
  renderDepartments(filtered);
});

// ==== KHỞI TẠO ====
renderDepartments();

// ==============================
// 🌙 CHẾ ĐỘ SÁNG / TỐI
// ==============================
const darkToggle = document.getElementById("darkToggle");

if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    const body = document.body;
    const icon = darkToggle.querySelector("i");

    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
      localStorage.setItem("theme", "dark");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
      localStorage.setItem("theme", "light");
    }
  });

}
