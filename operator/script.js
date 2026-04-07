// operators--> sign or symbols
// operator are symbol or keyword used to performance operation on the value and variable
// 1. Arithmatic operator
// let a=20
// let b=10
// let c=a+b
// console.log(c);
// let d=a-b;
// console.log(d);
// let e=a*b
// console.log(e)
// let f=a/b
// console.log(f);
// let g=a%b
// console.log(g);
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b)
// console.log(a**b);
// let y = -(4 ** 2);
// console.log(y);
// increment decrement operator

// let a=10
// let b=++a
// console.log(b);
// let a=10
// let b=a++
// console.log(b);
// let a=10
// let b=--a
// console.log(b);
// let a=10
// let b=a--
// console.log(b);







// let c=a+=b
// console.log(c);
// let x=5
// x+=2*15%3-4
// console.log(x)
// let day=3;
// switch(day){
//     case 1:
//         console.log("sunday")
//         break;
//         case 2 :
//             console.log("monday");
//             break;
//             case 3:
//                 console.log("tuesday");
//                 break;
//         default:
//                 console.log("hiii");
                    
                
            
// }
// for in loop using for object
// var obj={
//     name:"shiva",
//     age: 18,
//     add:"samaaspur",
//     id:23,
//     counntry:"india"
// }
// for(var key in obj){
//     console.log(obj[key]);
    
// }

// while loop
// let a=1;
// while(a<=5){
//     console.log( "hello");
//     a++;
    
// }
// let b=1
// do{
//     console.log("shivay");
//     b++;
    
// }while(b<=10)


// for loop
// for (i=1; i<=10; i++)
// {
//     console.log(i +  "hello");
    
// }

// for each loop
// let a=["banana","apple","graphs","Shivya","golu"]
// a.forEach(function(value, index){
//     console.log(index + ":" + value);
    
// });
 
// arryay in js
// let arr=[10,"shiva",true, null,50]
// let sum=0;
// for(let a=0; a<=4;a++){
// document.writeln(arr[a]+"<br>");
// sum=sum+arr[a]
// }
// document.writeln("sum of array:"+ sum)
// let arr= new Array(2)
// arr[0]="19"
// arr[2]=10
// for(let i=0;i<=2;i++)
// {
//     arr[i]=prompt("enter  the value")
//     document.writeln(arr[i] + "<br>")
// }

// function in js
// function fun(){
//     document.writeln("hello shivay bhardwaj how are you")
//     document.writeln("<br>")
// }
// fun()
// fun()
// fun()
// fun()
// function fun(a,b){
//     document.writeln(a+b)
 
//     document.writeln("<br>")
// }
// fun(10,20)
// fun(20,40)
// fun(20, 50)
//  let a="shiva"
// function fun(){
   
//     document.writeln(a)
// }
// fun()
// document.writeln(a)
// function fun(){
//     document.writeln("hello are you ready for task");
// }
// function poli(str){
//     let a=str.split("").reverse().join("");

// return str.toLowerCase() === a.toLowerCase();
// }
// console.log(poli("dad"));

let arr=[10,30,"Sharma", [20,30], {name: "Shivay"},10, "mohit", "neetu","khushbu"]
// let arr1=[20,59,59,59]
// let x=arr.concat(arr1)
// arr.push("hello",302,57)    add the last element in the array
// console.log(x);
// console.log(arr);
// console.log(arr.at(-1));
// arr.pop()
// arr.pop()  remove last element in the array and change the originaal value in the array
// console.log(arr);
// arr.shift()
// console.log(arr) remov the fist element in the array and modified original value
// arr.unshift("heiiiii")
// console.log(arr); add the first element in array

// console.log(arr.includes(48)); if passd value exist then retutn true and if passsed value does nt exist thenreturn false

// console.log(arr.indexOf(30))start left to right if value exist return value of the index otherwise if value does not exist return -1
// console.log(arr.lastIndexOf(10))start right to left
// let x=arr.toString()
// console.log(x);
// let arrJoin=arr.join("--")
// console.log(arrJoin);
// let arrFill=arr.fill("Sharma", 2, 4)
// console.log(arrFill);
// let arr1=[38,94,9,49,"xdx","dydy",[10,80,70]]
// let x=arr1.flat()
// console.log(arr1);
// let userName="Shivani ";
// let password="1232";
// let result=(userName&&password)?("succesfully login"):("invalid username and password")
// console.log(result);
// let wheather="rainy"
// if(wheather==="rainy"){
//     console.log("you  take an umrella");
    
// }else
// {
//     console.log("enjoy the wheather ssunshine");
    
// }
//  using nested if
// let age=prompt("enter the age")
// let isIdcard=false
// if (age>=18){
//     if(isIdcard){
//         console.log("you can go to club");
        
//     }else{
//         console.log("you need to idcard");
        
//     }
// }else{
//     console.log("you can not go to club");
    
// }

// let haSubscription=false;
// let subscriptioType="primium";
// if (haSubscription)
// {
//      if(subscriptioType==="standard"){
//         console.log("you have access to limited content");
//         }else if(subscriptioType==="primium"){
//             console.log("you have accss to all cntent");
            
//         }else{
//             console.log("you dont have any content");
            
//         }
// }else{
//     console.log("please subscribe the access content");
    
// }


// let userRole=prompt("enter the user role")
// switch(userRole){
//     case "admin":
//         console.log("full aceess in admin");
//         break;
//         case "editor":
//             console.log("editor access");
//             break;
//             case "viewer":
//                 console.log("viewer access");
//                 break;
//                 default: console.log("invalide access");
// }



// let totalBalance=1000000;
// let userChoice=prompt("Enter your coice[1.check balance 2.deposite 3.withdraw 4.exit")

// if(userChoice===1){
//     console.log("your current balance is:", totalBalance);
//     }else if(userChoice===2){
//         let depositAmount=prompt("enter amount to deposit")
//         if(depositAmount > 0){
//             totalBalance=totalBalance+depositAmount;
//             console.log("deposit successfully");
            
//             console.log("your current amount is:", totalBalance);
            
//         }else{
//             console.log("please enter valide amount");
            
//         }
        

//     }
//     else if(userChoice===3){
//         let withdraw=prompt("enter amount to withdraw")
//         if(withdraw > 0 && withdraw>=totalBalance){
//             totalBalance=totalBalance-withdraw
//             console.log("withdraw successfully");
            
//             console.log("your current balance is :", totalBalance);
            
//         }else{
//             console.log("please enter valid withdraw");
            
//         }
//     }else {
//         console.log("Thanks for comming!");
        
//     }




function fun(n){
    
let sum=0; 
for(i=1; i<=n; i++){
    sum=sum+i;
    console.log("sum =", sum)
}

}
fun(10) 





