// Question #1
const myTodo = [
  { id: 1, todo: "Buy groceries" },
  { id: 2, todo: "Finish homework" },
  { id: 3, todo: "Call mom" },
  { id: 4, todo: "Wash dishes" },
];
// เริ่มเขียนโค้ดตรงนี้

//เพิ่ม key id:5
myTodo.push  ({
  id:5,
  todo:"Walk the dog"
})
console.log(myTodo);

//แก้ไข id4 todo เป็น "Go to the gym"
myTodo[3].todo = "Go to the gym"
console.log(myTodo);


//ลบตัวท้ายออก
myTodo.pop([])
console.log(myTodo);