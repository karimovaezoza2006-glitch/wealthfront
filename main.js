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




//8-homework//
//1-masala//
// function foo(n, m) {
//   let c = 0
//   for (let i = n; i <= m; i++) {
//     let tub = true
//     if (i < 2) tub = false
//     for (let j = 2; j < i; j++) if (i % j == 0) tub = false
//     if (tub) c++
//   }
//   console.log(c)
// }
// foo(10, 50)



// //2-masala//
// function foo(N) {
//   let sum = 0
//   for (let i = 1; i <= N; i++) if (N % i == 0) sum += i
//   let rev = Number(sum.toString().split("").reverse().join(""))
//   let tub = true
//   for (let j = 2; j < rev; j++) if (rev % j == 0) tub = false
//   console.log(tub)
// }
// foo(12)


//3-masala//
// function foo(N) {
//   let d = N.toString().split("").map(Number)
//   let odd = d.filter(x => x % 2).reduce((a,b)=>a+b,0)
//   let all = d.reduce((a,b)=>a+b,0)
//   let tub = true
//   for (let j = 2; j < odd; j++) if (odd % j == 0) tub = false
//   console.log(tub ? N/odd : N/all)
// }
// foo(753)

//4-masala//
// function foo(arr) {
//   let musbat = arr.filter(x => x > 0)
//   let manfiy = arr.filter(x => x < 0)
//   console.log("Musbat:", musbat)
//   console.log("Manfiy:", manfiy)
// }
// foo([6, -32, 87, -12, -76, 32, 866, -111])


//5-masala//
// function foo(arr, son) {
//   console.log(arr.includes(son) ? son + " massivda bor " : son + " massivda yo'q ");
// }
// const arr = [6, -32, 87, -12, -76, 32, 866, -111];
// foo(arr, 32); 
// foo(arr, 5);  



//6-masala//
let arr = [5, 3, 8, 1, 2];

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] > arr[j]) {
      let temp = arr[i];   
      arr[i] = arr[j];   
      arr[j] = temp;       
    }
  }
}

console.log(arr); 


//7-masala//
// let arr = [1, 2, 2, 3, 4, 4, 5];
// let yangi = [];

// for (let i of arr) {
//   if (!yangi.includes(i)) {   
//     yangi.push(i);            
//   }
// }

// console.log(yangi); 




//8-masala//
let str = "banana";
let natija = {};

for (let harf of str) {
  if (natija[harf]) {       
    natija[harf]++;        
  } else {
    natija[harf] = 1; 
  }
}

console.log(natija); 
//9-masala//

//10-masala//
// function foo(n) {
//     for(let i = 1; i <= n; i++){
//         let qator = ""
//         for(let j = 1; j <= i; j++){
//             qator += "*"
//         }
//         console.log(qator)
//     }
// }

// foo(12)
