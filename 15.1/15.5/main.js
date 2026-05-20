let chuoi = prompt('Nhập một chuỗi kí tự bất kì:');

let demNguyenAm = 0;

const nguyenAm = "aeouiAEOUI";

for( let i = 0; i < chuoi.length; i++){
    let kiTuHienTai = chuoi[i];
    if (nguyenAm.includes(kiTuHienTai)){
        demNguyenAm++;
    }
}

console.log("Chuỗi kí tự vừa nhập là", chuoi);
console.log("Số lượng kí tự nguyên âm trong chuỗi là", demNguyenAm);
