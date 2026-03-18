let contacts = [
  {
    name: "Nguyễn Văn An",
    phone: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    name: "Trần Thị Bình",
    phone: "0912345678",
    email: "tranthibinh@email.com",
  },
  { name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com" },
  {
    name: "Phạm Thị Dung",
    phone: "0934567890",
    email: "phamthidung@email.com",
  },
  { name: "Hoàng Văn Em", phone: "0945678901", email: "hoangvanem@email.com" },
];

const form = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const tbody = document.getElementById("contact-tbody");
const submitBtn = document.querySelector(".btn-add");

const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let editIndex = -1;

const renderContacts = () => {
  tbody.innerHTML = "";
  if (contacts.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">Không có dữ liệu</td>
      </tr>
    `;
    return;
  }

  contacts.forEach((contact, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${contact.name}</td>
      <td>${contact.phone}</td>
      <td>${contact.email}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editContact(${index})">Sửa</button>
          <button class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });
};

const validate = (name, phone, email, isEdit = false, index = -1) => {
  if (!name) {
    alert("Họ tên không được để trống!");
    return false;
  }

  if (name.length < 2) {
    alert("Họ tên phải có ít nhất 2 ký tự!");
    return false;
  }

  for (let char of name) {
    if (!char.match(/[a-zA-ZÀ-ỹ\s]/)) {
      alert("Họ tên không được chứa số hoặc ký tự đặc biệt!");
      return false;
    }
  }

  if (!phone) {
    alert("Số điện thoại không được để trống!");
    return false;
  }

  if (!phoneRegex.test(phone)) {
    alert(
      "Số điện thoại không hợp lệ! Vui lòng nhập số điện thoại 10 chữ số (bắt đầu bằng 0) hoặc định dạng quốc tế (+84...)",
    );
    return false;
  }

  if (!email) {
    alert("Email không được để trống!");
    return false;
  }

  if (!emailRegex.test(email)) {
    alert("Email không hợp lệ!");
    return false;
  }

  const isDuplicate = contacts.some((c, i) => {
    if (isEdit && i === index) return false;
    return c.email === email;
  });

  if (isDuplicate) {
    alert("Email đã tồn tại trong danh bạ!");
    return false;
  }

  return true;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (editIndex === -1) {
    if (!validate(name, phone, email)) return;
    contacts.push({ name, phone, email });
    alert("Thêm liên hệ thành công!");
  } else {
    if (!validate(name, phone, email, true, editIndex)) return;
    contacts[editIndex] = { name, phone, email };
    alert("Cập nhật liên hệ thành công!");
    editIndex = -1;
    submitBtn.textContent = "Thêm";
  }

  renderContacts();
  form.reset();
});

const deleteContact = (index) => {
  if (confirm("Bạn có chắc chắn muốn xóa liên hệ này?")) {
    contacts.splice(index, 1);
    renderContacts();
    alert("Xóa liên hệ thành công!");
  }
};

const editContact = (index) => {
  const contact = contacts[index];
  nameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;

  editIndex = index;
  submitBtn.textContent = "Cập nhật";
};

renderContacts();
