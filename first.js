let a=7;
let b=6;
console.log(a--);
console.log(a);
console.log(a+=4);
//logical operator
// 

a=4; 
b=3;
let cond1=a>b;
let cond2=a==4;
console.log("cond1&&cond2 =",cond1&&cond2);
//conditional statement
let age=25;
if(age>18){
    console.log("you can vote");

}
if(age<18){
    console.log("you cannot vote");
}
let mode="dark";
let color;
if(mode=="dark")
{
    color="black";
}
else{
    color="white";
}
console.log(color);
//even odd number
let num=10;
if(num%2==0)
{
    console.log(num,"is even");
}
else{
    console.log(num,"is odd");
}
age=56;
age>18 ? console.log("adult"):console.log("not adult");
age=prompt("enter your age");
console.log(age);
let number=prompt("enter a number");
if(number%5==0)
{
    console.log(number,"is multiple of 5");
}
else{
   console.log( number,"is not multiple of 5");
}

let score=prompt("enter a score");
if(score>=80&&score<=100)
{
    console.log("student have secured A GRADE");
}
else if(score>=70&&score<=89){
    console.log("student have ssecured B GRADE");
}
else if(score>=60&&score<=69)
{
    console.log("C GRADE");
}
else if(score>=50&&score<=59)
{
    console.log("D GRADE");
}
else{
    console.log("failed");
}


let sum=0;
for(let i=0;i<=5;i++)
{
    sum=sum+i;
}
console.log(sum);

