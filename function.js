
let a=300;  //global scope
if(true){
    let a=10;
const b=20;       //block scope

}
//console.log(a);


function one(){
    const username="nimish"
    function two(){
        const website="youtube"
        console.log(username);
    }
   //
   // console.log(website);
    two()
}
one()




function addone(num){
    return num+1;
}
addone(5)

const addtwo=function(num){
    return num+2;
}
addtwo(5)


/***********************arrow function ************************/