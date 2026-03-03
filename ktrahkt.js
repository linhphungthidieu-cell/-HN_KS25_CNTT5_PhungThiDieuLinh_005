let staffs = [
    { id: 1, name: "Nguyen Van A", age: 25, salary: 5000000, position: "tester" },
    { id: 2, name: "Dang Thi B", age: 21, salary: 6500000, position: "manager" },
    { id: 3, name: "Tran Van C", age: 22, salary: 500000, position: "intern" },
    { id: 4, name: "Phung Thi D", age: 29, salary: 9500000, position: "developer" }
];

let currentId = 4;
let choice;

function createStaff() {
    let name = prompt("Enter Name:");
    let age = Number(prompt("Enter Age:"));
    let salary = Number(prompt("Enter salary:"));
    let position = prompt("Enter Position (Developer, Tester, Manager, Intern):");

    let staff = {
        id: ++currentId,
        name: name,
        age: age,
        salary: salary,
        position: position
    };

    staffs.push(staff);
    alert("Thêm nhân viên thành công\nID: " + staff.id);
}

function deleteStaff() {
    let deleteId = Number(prompt("Nhập ID nhân viên cần xóa:"));

    let beforeLength = staffs.length;

    staffs = staffs.filter(function (s) {
        return s.id !== deleteId;
    });

    if (beforeLength === staffs.length) {
        alert("ID không tồn tại");
    } else {
        alert("Nhân viên đã được xóa");
    }
}

function showStaff() {
    if (staffs.length === 0) {
        alert("Không có nhân viên nào.");
        return;
    }

    let result = "    DANH SÁCH NHÂN VIÊN    \n";

    staffs.forEach(function (s) {
        result += "Mã: " + s.id +
            " | Họ tên: " + s.name +
            " | Tuổi: " + s.age +
            " | Lương: " + s.salary +
            " | Chức vụ: " + s.position + "\n";
    });

    alert(result);
}

function updateStaff() {
    let updateId = Number(prompt("Nhập ID nhân viên cần cập nhật:"));

    let staff = staffs.find(function (s) {
        return s.id === updateId;
    });

    if (!staff) {
        alert("ID nhân viên không tồn tại");
        return;
    }

    staff.name = prompt("Nhập tên mới:", staff.name);
    staff.age = Number(prompt("Nhập tuổi mới:", staff.age));
    staff.salary = Number(prompt("Nhập lương mới:", staff.salary));
    staff.position = prompt("Nhập chức vụ mới:", staff.position);

    alert("Đã cập nhật nhân viên thành công!");
}

do {
    let menu =
        `     HỆ THỐNG QUẢN LÝ NHÂN VIÊN
        1. Thêm nhân viên
        2. Xóa nhân viên
        3. Hiển thị danh sách nhân viên
        4. Cập nhật thông tin nhân viên
        5. Tìm nhân viên
        6. Lọc nhân viên theo chức vụ
        7. Tính tổng lương cho công ty
        8. Sắp xếp nhân viên theo lương
        9. Tìm kiếm nhân viên theo khoảng lương
        10. Thoát
        Nhập lựa chọn (1-10):`;

    choice = Number(prompt(menu));

    switch (choice) {
        case 1:
            createStaff();
            break;

        case 2:
            deleteStaff();
            break;

        case 3:
            showStaff();
            break;

        case 4:
            updateStaff();
            break;

        case 10:
            console.log("Đăng xuất hệ thống. Hẹn gặp lại");
            break;

        default:
            console.log("Lựa chọn không hợp lệ");
    }

} while (choice !== 10);