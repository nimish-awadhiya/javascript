const email="nimish.com"
if(email)
{
    console.log("user have email");
}
else{
    console.log("dont have email");
}



//falsy values
//false,0,-0,big int on,"",null,undefined,NaN
//trutghy values
// "0",'false'," ",[],{},function(){}
const emptyObj={}
if(Object.keys(emptyObj).length===0){
    console.log("object is empty");
}