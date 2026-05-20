let numbers = [];

for ( let i = 0; i < 10; i++){
    let input = prompt(`Nhập phần tử thứ ${i + 1}`);
    numbers.push(parseInt(input));
}

let max = numbers[0];
let maxIndex = 0;

for ( let i = 1 ; i < numbers.length; i ++){
    if ( numbers[i] > max){
        max = numbers[i];
        maxIndex = i;
    }
}

console.log("Mảng vừa nhập vào là ", numbers);
console.log("Phần tử trong mảng lớn nhất là ", max);
console.log("Vị trí của phần tử lớn nhất này là ", maxIndex);
console.log(`Tương đương với vị trí ${maxIndex + 1} bạn nhập vào`);