// Question #3
let userPassword = "";
// เริ่มเขียนโค้ดตรงนี้

//ต้องหาความยาวลอง .lentg

function checkPasswordStrength(userPassword) {

    // ประกาศตัวแปรมาเก็บข้อความก่อน 
    let message = ""
    if(userPassword.length < 6){
        message = "Weak"
    }else if (userPassword.length <= 10 && userPassword.length >=6){
        message = "Medium"
    }else{
        message = "Strog"
    }
 return message;
}

userPassword = "ssswnalWadqQ"
console.log(checkPasswordStrength(userPassword));

userPassword = "TechUp"
console.log(checkPasswordStrength(userPassword));

userPassword = "abcde"
console.log(checkPasswordStrength(userPassword));


