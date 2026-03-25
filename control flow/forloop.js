for (let i = 0; i <10 ;i++)
    { const element = i;
   // console.log(element);
    
 }


 for(let i=0;i<10;i++)
 {
   // console.log(`outer loop: ${i}`);
    for(let j=0;j<10;j++)
    {
        //console.log(`innerloop:${j} and outer loop${i}`);
        //console.log(i+'*'+j+'='+i*j);
    }
 }
 let myarray=["flash","batman","superman"]
 for(let index=0;index<myarray.length;index++)
 {
    const element=myarray[index]
   // console.log(element);

 }

 //break and continue
 for(let index=1;index<=20;index++)
 {
    if(index==5)
    {
        break;
    }
    console.log(`value of i is ${index}`);
 }
 for(let index=1;index<=20;index++)
 {
    if(index==5)
    {
        console.log(`detected value${index}`);
        continue;
    }
    console.log(`value of i is ${index}`);
 }
