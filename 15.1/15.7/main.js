let numbers = [];
const soLuong = 10;

for (let i = 0; i < soLuong; i++) {
    let input = prompt(`Nhập phần tử số ${i + 1}:`);
    numbers.push(parseInt(input));
}

console.log("Mảng trước khi sắp xếp: " + JSON.stringify(numbers));


for (let i = 0; i < numbers.length - 1; i++) {

    for (let j = 0; j < numbers.length - 1 - i; j++) {

        if (numbers[j] < numbers[j + 1]) {
        
            let temp = numbers[j];
            numbers[j] = numbers[j + 1];
            numbers[j + 1] = temp;
        }
    }
}

console.log("Mảng sau khi sắp xếp giảm dần: " + JSON.stringify(numbers));