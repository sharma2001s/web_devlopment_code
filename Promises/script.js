let condi=true
let proms=new Promise(function(resolve,reject){
    
    if (condi){
        resolve("I am succesfull")
    }else{
        reject("I am rejected for your work")
    }
})
let onFullfilled=(result)=>{
    console.log(result);
    
}
let onRejection=(error)=>{
    console.log(error);
    
}
proms.then(onFullfilled)
proms.catch(onRejection)
console.log(proms);
