// property method
// let button1=document.querySelector('.btn')

// button1.onclick = ()=>{
//     console.log("main property method ka click button hu");
    
// }
// let button2=document.querySelector('.btn2')
// button2.ondblclick=()=>{
//     console.log("i  am second button of the property method");
    
// }


// listner method   same element pr same eent multipe time lga skt h
let button3=document.querySelector('.btn3')
// button3.addEventListener('click',()=>{
//     console.log("this is a event listner");
    
// })
  
// button3.addEventListener('click',()=>{
//     console.log("this is a event 2listner");
    
// })

// let show=()=>{
//     console.log("hello");
    
// }
// button3.addEventListener('click',show)
// button3.removeEventListener('click',show)

// event object

 
// button3.addEventListener('click',(eventobj)=>{
//     console.log(eventobj);
    
// })

// mousupmouse own event lisner
let button4=document.querySelector('.btn4')
let box=document.querySelector('.box')
// button4.addEventListener('mousedown',function(){
//     console.log("mouse down");
    
// })
// button4.addEventListener('mouseup',function(){
//     console.log("mouse up");
    
// })

// mouse enetr mouse leave event
// box.addEventListener('mouseenter',()=>{
//     console.log("mouse box main enter ho gya hai");
    
// })
// box.addEventListener('mouseleave',()=>{
//     console.log("mouse box se leave ho gya hai");
    
// })

//  box.addEventListener('mousemove',()=>{
//     console.log("mouse move ho rha h");
    
// })

// for keypress event
// / button4.addEventListener('keypress',()=>{
//     console.log("key press ho gya h");
    
// })

// form event
// let nameInput=document.querySelector('.name')
// let  form=document.querySelector('form')
// form.addEventListener('submit',(e)=>{
//     e.preventDefault()
//     console.log("succesefully submit");
    
// })

// increment decrement button

let dec=document.querySelector('.decbtn')
let btn6=document.querySelector('.btn6')
let inc=document.querySelector('.incbtn')

dec.addEventListener('click',()=>{
    console.log(btn6.innerHTML);
    
})




