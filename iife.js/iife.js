//immediately involed function expression
//global scope ke pollution se problem hoti hai global scpe ke variables ke pollution ko hatanw ke liye iife use karte hai
(function chai(){
    console.log("db is connected")

})();
(function aurcode(){
    console.log(`db connected two`);
}) ()
