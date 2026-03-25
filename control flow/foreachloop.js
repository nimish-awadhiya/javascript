const coding=["c++","js","python","java"]
coding.forEach(function (val){
    console.log(val);
})
coding.forEach((item)=>{
console.log(item);
})
function printMe(item){
    console.log(item);
}
coding.forEach(printMe)
const myCoding=[{
    languageName: "javascript",
    languageFile: "js"
},
{
    languageName:"python",
    languageFile:"py"
},
{
    languageName:"java",
    languageFile:"java"
},]
myCoding.forEach((item)=>{
    console.log(item.languageName);
})