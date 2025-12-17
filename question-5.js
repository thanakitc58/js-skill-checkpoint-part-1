// Question #5
const products = [
  {
    name: "เสื้อยืด",
    price: 10,
    quantity: 2,
  },
  {
    name: "กางเกงยีนส์",
    price: 5,
    quantity: 3,
  },
  {
    name: "เสื้อเชิ้ต",
    price: 10,
    quantity: 5,
  },
];

const promotionCode = "SALE50";
// เริ่มเขียนโค้ดตรงนี้
function calculateTotalPrice(products,promotionCode) {
      let  disCountPrice = 0;
      for (let i = 0; i < products.length; i++) {
        if(promotionCode === "SALE20"){
          // สูตรจะเป็น price*quantity*0.8(สมมุติ 20%)
          disCountPrice += (products[i].price*products[i].quantity)*0.8
        }else if(promotionCode === "SALE50"){
          disCountPrice += (products[i].price*products[i].quantity)*0.5
        }else if(promotionCode === ""){
          disCountPrice += (products[i].price*products[i].quantity)
        }
          
      }
  return disCountPrice
}


let result = calculateTotalPrice(products,promotionCode)
console.log(result);

//ขอเปลี่ยน const เป็น let จะได้เอามาเทียบนะครับ
