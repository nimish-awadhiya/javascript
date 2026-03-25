const userloggedIn=true
const debitcard=true
const loggedInFromGoogle=false
const loggedInFromEmail=true
if(userloggedIn&&debitcard){
    console.log("allow to buy course");
}
if(loggedInFromEmail||loggedInFromGoogle)
{
    console.log("user logged in");
}