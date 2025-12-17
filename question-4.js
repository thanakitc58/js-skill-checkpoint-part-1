// Question #4
const inventory = [
  { name: "Apple", price: 35, quantity: 100 },
  { name: "Banana", price: 10, quantity: 522 },
  { name: "Orange", price: 30, quantity: 60 },
];
// เริ่มเขียนโค้ดตรงนี้

//loop เข้าไปในตัว quanlity แล้วเทียบทีละค่าและแทนค่าออกมา
//มันเป็นค่าน้อยที่สุดเราใส่เป็น 0 ไม่ได้เลยเพราะมันจะ return ค่าเป็น 0 มาตลอดตอนเราเทียบ เราต้องย้าย min ไปอยู่สักที่ของ array quantity ก่อน
let minQuantity = inventory[0].quantity;
console.log(minQuantity);


for (let i = 0; i < inventory.length; i++) {
      if(inventory[i].quantity < minQuantity){
        minQuantity = inventory[i].quantity
        namefuit = inventory[i].name
      }
  
}
//ลองเปลี่ยน quantity 
//เกือบลืมใส่ผลลัพธ์ตามโจท*****
console.log(`สินค้าที่มีจำนวนต่ำที่สุดในคลังสินค้าคือ ${namefuit} ${minQuantity} ชิ้น`);


