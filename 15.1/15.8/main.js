let a = [];
let b = [];
let c = [];

for (let i = 0; i < 10; i++) {
    let input = prompt(`Mảng A - Nhập phần tử thứ ${i + 1}:`);
    a.push(parseInt(input));
}

for (let i = 0; i < 10; i++) {
    let input = prompt(`Mảng B - Nhập phần tử thứ ${i + 1}:`);
    b.push(parseInt(input));
}

for (let i = 0; i < b.length; i++) {
    c[i] = b[i];
}

for (let i = 0; i < a.length; i++) {

    c[i + 10] = a[i];
}
console.log("Mảng a: " + JSON.stringify(a));
console.log("Mảng b: " + JSON.stringify(b));
console.log("Mảng c sau khi nối (b trước, a sau) là: " + JSON.stringify(c));