const user={
    username: "nimish",
    price:99,
    welcomeMessage: function(){
        console.log(`${this.username},welcome to website`);
        console.log(this);
    }

}
console.log(this)


function chai(){
    let username="nimish"
    console.log(this.username);
}
chai()//this inside function will give undefined


//const myn=function()
//{
//    let username="nimish"
//    console.log(this.username);
//}
//myn()


//const addtwo=(num1,num2)=>{
  //  return num1+num2
//}
//console.log(addtwo(3,4));
const addtwo=(num1,num2)=> ( num1+num2)  //implicit return
