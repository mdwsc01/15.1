let numbers = [];
const soLuong = 10;

for (let i = 0; i < soLuong; i++) {
    let input = prompt(`Nhập phần tử số ${i + 1}:`);
    numbers.push(parseInt(input));
}

let x = parseInt(prompt("Nhập vào số nguyên X cần tìm:"));

let isFound = false;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === x) {
        isFound = true; 
        break;         
    }
}

console.log("Mảng số nguyên đã nhập là:", numbers);

if (isFound === true) {
    console.log(`Number ${x} is in the array`);
} else {
    console.log(`Number ${x} is not in the array`);
}