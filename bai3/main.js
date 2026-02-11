let books = [
    { ma: "12345", ten: "Toán", nam: 2000, soQuyen: 3, tinhTrang: true },
    { ma: "23456", ten: "Văn", nam: 1998, soQuyen: 4, tinhTrang: true },
    { ma: "37456", ten: "Tiếng Anh", nam: 1999, soQuyen: 0, tinhTrang: false }
];

function capNhatTinhTrang(book) {
    book.tinhTrang = book.soQuyen > 0;
}

function timSach(ma) {
    for (let i = 0; i < books.length; i++) {
        if (books[i].ma === ma) return books[i];
    }
    return null;
}


function maHopLe(ma) {
    if (ma.length !== 5) return false;
    if (ma[0] < "1" || ma[0] > "5") return false;

    for (let i = 1; i < 5; i++) {
        if (ma[i] < "0" || ma[i] > "9") return false;
    }
    return true;
}

function hienThi() {
    let tb = document.getElementById("tb");
    tb.innerHTML = "";

    for (let i = 0; i < books.length; i++) {
        let b = books[i];
        tb.innerHTML += `
      <tr>
        <td>${b.ma}</td>
        <td>${b.ten}</td>
        <td>${b.nam}</td>
        <td>${b.soQuyen}</td>
        <td>${b.tinhTrang ? "True" : "False"}</td>
      </tr>
    `;
    }
}


function themSachMoi() {
    let ma = prompt("Nhập mã sách (vd 12345):");
    if (!ma) return;
    ma = ma.trim();

    if (!maHopLe(ma)) {
        alert("Mã sai! Mã phải 5 ký tự, ký tự đầu 1-5, 4 ký tự sau là số.");
        return;
    }

    if (timSach(ma)) {
        alert("Mã đã tồn tại! Dùng 'Thêm sách đã có'.");
        return;
    }

    let ten = prompt("Nhập tên sách:");
    if (!ten) return;

    let nam = parseInt(prompt("Nhập năm xuất bản (4 số):"), 10);
    if (!(nam >= 1000 && nam <= 9999)) {
        alert("Năm sai! Phải là 4 chữ số.");
        return;
    }

    let soQuyen = parseInt(prompt("Nhập số quyển:"), 10);
    if (!Number.isInteger(soQuyen) || soQuyen < 0) {
        alert("Số quyển sai! Phải là số nguyên >= 0.");
        return;
    }

    let book = { ma, ten: ten.trim(), nam, soQuyen, tinhTrang: soQuyen > 0 };
    books.push(book);
    hienThi();
}


function themSachDaCo() {
    let ma = prompt("Nhập mã sách cần thêm:");
    if (!ma) return;
    ma = ma.trim();

    let book = timSach(ma);
    if (!book) {
        alert("Không tìm thấy mã sách.");
        return;
    }

    let them = parseInt(prompt("Nhập số quyển muốn thêm:"), 10);
    if (!Number.isInteger(them) || them <= 0) {
        alert("Sai! Phải nhập số nguyên >= 1.");
        return;
    }

    book.soQuyen += them;
    capNhatTinhTrang(book);
    hienThi();
}


function muonSach() {
    let ma = prompt("Nhập mã sách muốn mượn:");
    if (!ma) return;
    ma = ma.trim();

    let book = timSach(ma);
    if (!book) {
        alert("Không tìm thấy mã sách.");
        return;
    }

    if (book.soQuyen === 0) {
        alert("Sách đã hết!");
        capNhatTinhTrang(book);
        hienThi();
        return;
    }

    let muon = parseInt(prompt("Nhập số quyển muốn mượn:"), 10);
    if (!Number.isInteger(muon) || muon <= 0) {
        alert("Sai! Phải nhập số nguyên >= 1.");
        return;
    }

    if (muon > book.soQuyen) {
        alert("Không đủ sách để mượn!");
        return;
    }

    book.soQuyen -= muon;
    capNhatTinhTrang(book);
    hienThi();
}


function sachNhieuNhat() {
    if (books.length === 0) return;

    let max = books[0];
    for (let i = 1; i < books.length; i++) {
        if (books[i].soQuyen > max.soQuyen) max = books[i];
    }

    alert(`Sách nhiều nhất: ${max.ma} - ${max.ten} (${max.soQuyen} quyển)`);
}


hienThi();