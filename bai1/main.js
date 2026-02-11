let input = prompt("Nhập dãy số nguyên cách nhau dấu phẩy")
if (input === null || input.trim() === "") {
    console.log("Bạn chưa nhập gì")
} else {
    let parts = input.trim().split(/[\s,]+/);
    if (parts.length > 50) {
        alert("Bạn nhập quá 50 số")
        parts = parts.slice(0, 50)
    }
    let arr = [];
    for (let i = 0; i < parts.length; i++) {
        let x = Number(parts[i]);
        if (Number.isInteger(x)) {
            arr.push(parseInt(x));

        }
    }
    console.log("Mảng dùng để tính:", arr);

    let sum = 0;
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (i % 2 === 0 && arr[i] % 2 !== 0) {
            sum += arr[i];
            count++;
        }
    }
    if (count > 0) {
        console.log("Trung bình cộng = ", sum / count)
    } else {
        console.log("không có số lẻ ở vị trí chẵn ")
    }
}