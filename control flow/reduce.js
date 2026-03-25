const myNums=[1,2,3]
//const myTotal=myNums.reduce(function (acc,currval){
 //   console.log(`acc: ${acc} and currval : ${currval}`);
   // return acc+currval
//},0)
//console.log(myTotal);
const shoppingcart=[
    {
        itemName:"jscourse",
        price:2999
    },
    {
        itemName:"pycourse",
        price :999

    },
    {
        itemName:"mob dev course",
        price:5999
    },
    {
        itemName:"datascience course",
        price:12999
    },

]
const pricetoPay=shoppingcart.reduce((acc,item)=>acc+item.price,0)
console.log(pri)
    
