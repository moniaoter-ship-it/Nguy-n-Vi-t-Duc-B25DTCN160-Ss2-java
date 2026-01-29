let name = prompt("Nhập tên người dùng");
let role = prompt("Nhập vai trò (admin / student / guest)");
let account = Number(prompt("Số dư tài khoản:"));
let cards = prompt("Trạng thái thẻ (true / false)");
let days = Number(prompt("Số ngày quá hạn trả sách:"));

role = role ? role.toLowerCase() : "";
let card = cards === "true";

switch (role) {
  case "admin":
    console.log("Chào Admin, bạn có toàn quyền hệ thống");
    break;
  case "student":
    console.log("Chào sinh viên, bạn có thể mượn sách");
    break;
  case "guest":
    console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
    break;
  default:
    console.log("Lỗi: Vai trò không hợp lệ!");
}

if (!name) {
  console.log("YÊU CẦU BỊ TỪ CHỐI");
  console.log("Lý do: Tên người dùng không được để trống");

} else if (!(role === "student" || role === "admin")) {
  console.log("YÊU CẦU BỊ TỪ CHỐI");
  console.log("Lý do: Bạn không thuộc thẩm quyền mượn sách");

} else if (account <= 0 || !card) {
  console.log("YÊU CẦU BỊ TỪ CHỐI");
  console.log("Lý do: Thẻ không hợp lệ hoặc không đủ số dư");

} else {
  console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
}

if (days <= 0) {
  console.log("Cảm ơn bạn đã trả đúng hạn");

} else if (days <= 5) {
  console.log(`Quá hạn ${days} ngày`);
  console.log(`Tiền phạt: ${days * 5000} VNĐ`);

} else if (days <= 10) {
  console.log(`Quá hạn ${days} ngày`);
  console.log(`Tiền phạt: ${days * 10000} VNĐ`);

} else {
  console.log(`Quá hạn ${days} ngày`);
  console.log("TÀI KHOẢN BỊ KHÓA");
  console.log("Tiền phạt: 200000 VNĐ");
}
