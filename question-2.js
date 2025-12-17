
// Question #2
const inventory = [
  { name: "Apple", price: 35, quantity: 100 },
  { name: "Banana", price: 10, quantity: 50 },
];
// เริ่มเขียนโค้ดตรงนี้

//เปลี่ยน apple ให้มีสินค้า 200
inventory[0].quantity = 200;
console.log(inventory);
 
//เพิ่มส้ม
inventory.push({
  name: "Orange",
  price: 20,
  quantity:300,
})
console.log(inventory);

//รวมของจำนวนสินค้าทั้งหมดในสต็อก
//ถนัดแต่ for ดั้งเดิม
let sum = 0;
for (let i = 0; i < inventory.length; i++) {
    sum += (inventory[i].quantity*inventory[i].price)
}
console.log(`มูลค่ารวมของจำนวนสินค้าทั้งหมดในสต็อก ${sum} บาท`)