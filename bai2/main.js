function tonguoc(n) {
    let tong = 0;

    for (let i = 1; i < n; i++) {
        if (n % i === 0) {
            tong = tong + i;
        }
    }
    return tong;
}
function lacapsothanthiet(a, b){
    if (!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b <= 0) {
        return false;
    }
    let sumA = tonguoc(a);
    let sumB = tonguoc(b);

    if (sumA  === b && sumB === a) {
        return true;
    } else {
        return false;
    }
}
console.log(lacapsothanthiet(220, 284));
console.log(lacapsothanthiet(123, 456));