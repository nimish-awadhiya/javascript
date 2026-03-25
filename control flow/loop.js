
//for of loop
const arr=[1,2,3,4,5]
for (const num of arr) {
    console.log(num)
    
}
const greeting="hello world"
for(const num of greeting)
{
    console.log(num);
}
//map
const map=new Map()
map.set('IN','India')
map.set('USA','UNITED STATE OF  AMERICA')
map.set('fr','france')
for(const [key,value] of map)
{
    console.log(key,':-')
}
//*****************FOR IN LOOP */
const myObject={
    js:"javascript",
    cpp:"c++",
    rb:"ruby",
    swift:"swift by app"
}

for (const key in myObject) {
      
    console.log(`${key} is shortcut for ${myObject[key]}`);
    
}
//for array
const programming=["js","c++","java"];
for(const key in programming)
{
    console.log(programming[key]);
}