let numbers = [];
let count = 0;

for ( let i = 0; i < 10; i++){
    let input = Number(prompt(`Nhập phần tử thứ ${i + 1}`));
    numbers.push(input);
}

for ( let i = 0; i < numbers.length; i++){
    if ( numbers[i] >= 10){
        count++;
    }
}

console.log("Mảng số nguyên bạn đã nhập là: " + numbers);
console.log(`Trong mảng ${numbers.join(", ")} thì có ${count} số nguyên lớn hơn 10 `);