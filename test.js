const accountId=1445
console.log(accountId);
let accountEmail="nimish@google.com"
var accountPassword="12345"
accountCity="jaipur"
/*
prefer not to use var because of issue in block scope and functional scope
*/

accountEmail="hchc.com"
accountPassword="5678"
accountCity="mumbai"
let accountState;
console.table([accountId,accountEmail,accountPassword,accountCity,accountState]);
