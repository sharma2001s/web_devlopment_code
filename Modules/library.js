export let message="ES6 module";

export function user(name){
    console.log(`Hello ${name}`);
    
}
// user("Mohit")
// user( "Khusboo")
export class test{
    constructor(){
        console.log("constructor function");
        
    }
}
// short line for export
// export{message,user,test}