let numbers = [];

for ( let i = 0; i < 10; i++){
    let input = prompt(` Nhập phần tử thứ ${i + 1}`);
    numbers.push(parseInt(input));
}
 
console.log("Mảng gốc ban đầu là " + numbers);

numbers.reverse();

console.log("Mảng sau khi đảo ngược là " + numbers);