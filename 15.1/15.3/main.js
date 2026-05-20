let numbers = [];
const soLuong = 10;

for ( let i = 0; i < soLuong; i++){
    let input = prompt(` Nhập phần tử số ${i + 1}`);
    numbers.push(parseInt(input));
}

let max = numbers[0];
let sum = 0;

for ( let i = 0; i < numbers.length; i++){
    sum += numbers[i];
    if(numbers[i]> max){
        max = numbers[i];
    }
}

let avarage = sum / numbers.length;

console.log("Mảng bạn vừa nhập vào là", numbers);
console.log("Giá trị lớn nhất trong mảng là", max);
console.log("Giá trị trung bình của mảng là", avarage);