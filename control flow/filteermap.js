const coding=["js","ruby","java","python","cp"]
//const value=coding.forEach((item)=>{
   // console.log(item);
   // return item
//})
//console.log(value)
const myNum=[1,2,3,4,5,6,7,8,9,10]
//const newNum=myNum.filter((num)=>{
  //  return num>4})
//console.log(newNum);
const newNum=[]
myNum.forEach((item)=> {
    if(item>4)
    {
    newNum.push(item);
    }
    
});
//console.log(newNum);
const books=[
    { title:"book one",genre:"fiction",publish:1981,edition:2004},
    { title:"book two",genre:"nonfiction",publish:1992,edition:2008},
    { title:"book three",genre:"history",publish:1999,edition:2007},
     { title:"book four",genre:"nonfiction",publish:1989,edition:2010},
    { title:"book five",genre:"science",publish:2009,edition:2014},
    { title:"book six",genre:"fiction",publish:1987,edition:2010},
    { title:"book seven",genre:"history",publish:1986,edition:1996},
    { title:"book eight",genre:"science",publish:2011,edition:2017}]
    const userbook=books.filter((bk)=>bk.genre==="history"&&bk.publish>1990)
    console.log(userbook);
    const user=books.filter((bk)=>bk.publish<=2000&&bk.genre==="fiction")
    console.log(user);