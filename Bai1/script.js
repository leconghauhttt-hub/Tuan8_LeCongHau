$(document).ready(function() {
    $("#formDK").submit(function(e) {
        e.preventDefault();
        $(".error").text("");

        let valid = true;

        // Tên đăng nhập
        const tenDN = $("#tenDN").val().trim();
        const reTenDN = /^[A-Za-z][A-Za-z0-9_]{4,14}$/;
        if (!reTenDN.test(tenDN)) {
            $("#errTenDN").text("Tên đăng nhập phải bắt đầu bằng chữ, không có khoảng trắng, dài 5-15 ký tự");
            valid = false;
        }

        // Mật khẩu
        const mk = $("#matKhau").val();
        const reMK = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        if (!reMK.test(mk)) {
            $("#errMatKhau").text("Mật khẩu phải ≥8 ký tự, có chữ hoa, số, ký tự đặc biệt");
            valid = false;
        }

        // Nhập lại mật khẩu
        const nhapLai = $("#nhapLaiMK").val();
        if (nhapLai !== mk) {
            $("#errNhapLaiMK").text("Mật khẩu nhập lại không khớp");
            valid = false;
        }

        // Họ tên
        const hoTen = $("#hoTen").val().trim();
        const reHoTen = /^[A-ZĐ][a-zđ]*(\s[A-ZĐ][a-zđ]*)+$/;
        if (!reHoTen.test(hoTen)) {
            $("#errHoTen").text("Họ và tên phải viết hoa chữ cái đầu mỗi từ");
            valid = false;
        }

        // Ngày sinh ≥ 16 tuổi
        const ns = new Date($("#ngaySinh").val());
        const tuoi = new Date().getFullYear() - ns.getFullYear();
        if (tuoi < 16 || isNaN(ns)) {
            $("#errNgaySinh").text("Tuổi phải từ 16 trở lên");
            valid = false;
        }

        // Giới tính
        if ($("input[name='gt']:checked").length === 0) {
            $("#errGT").text("Vui lòng chọn giới tính");
            valid = false;
        }

        // Địa chỉ
        if ($("#diaChi").val().trim() === "") {
            $("#errDiaChi").text("Địa chỉ không được để trống");
            valid = false;
        }

        // Điện thoại
        const dt = $("#dienThoai").val();
        const reDT = /^(09|03|07|06|05|04)\d{8}$/;
        if (!reDT.test(dt)) {
            $("#errDienThoai").text("Số điện thoại không hợp lệ");
            valid = false;
        }

        // Email
        const email = $("#email").val();
        const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!reEmail.test(email)) {
            $("#errEmail").text("Email không hợp lệ");
            valid = false;
        }

        if (valid) alert("Đăng ký thành công!");
    });
});