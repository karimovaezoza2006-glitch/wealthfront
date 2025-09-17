//ichma-ich loop 
/*for(let i=0; i<5; i++){
    for( let j=0; j<10; j++){
        console.log(j , "j");
    }
    console.log(i, "i");
} */



// break usulidan foydalanib kurish
/*for(let i=0; i<10; i++){
    if (i==5){
        break;
    }
    console.log(i);
}*/



// Switch case 
/*let color = "blue";
switch (color){
    case "red":
    console.log("Bu rang qizil")
    break;
    case "blue":
    console.log("Bu rang ko'k")
    break;
    case "pink":
    console.log("Bu rang pushti")
    break;
    default:
    console.log("Bu rang mos emas")
} */


// length uzunligi
/*let str ="abdujalolova ezoza"
console.log(str.length);*/

// Slice- qanchadir qismni kesib berish uchun ishlatiladi. 
/*let str ="abdujalolova ezoza"
console.log(str.slice(0,10));*/

//replace metodi 
/*let str =("abdujalolova ezoza")
console.log(str.replace("ezoza","number"));*/


//concat metodi
/*let str =("abdujalolova ezoza")
console.log(str.concat(" salom"));*/

//split metodi
/*let str= "abdujalolova ezoza"
console.log(str.split("a"));*/

//ASCII jadvali yordamida 
/*let str="abdujalolova"
let result ="";
for(let i=0; i<str.length; i++){
    result +=str.charCodeAt(i)+ ",";
}
console.log(result)*/



//so'zni teskarisiga almashtirish
// let str = "quduq"
// let str1= "";
// for (let i=str.length-1;i>=0; i--){
//     str1+=str[i]
// }
// if (str===str1){
//     console.log("Bu palindrom so'z");
// }else{
//         console.log("Bu palindrom emas");
//     }


// console.log(Math.round(2.2))
// console.log(Math.ceil(2.2))
// console.log(Math.random());
console.log(Math.round(Math.random()*100));