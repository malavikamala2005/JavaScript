//try{
//let answer=10/0;
//console.log(answer)
//}
//catch(error){
  //  console.log("Error:",error.message)

//}

//let age=10;
//try{
  //  if(age<18){
    //    throw new Error("you ar not eligible to vote")
    //}
    //console.log("you are eligible to vote")
//}
//catch(error){
  //  console.log(error.message)
//}

//let age=10;
//if(age<18){
  //  console.log("you ar not eligible to vote")
//}
//console.log("you are eligible to vote")

//number validation

//function divide(a,b){
  //  try{
        //if(b===0){
    //        throw new Error("Cannot divide by zero")
      //  }
        //console.log("Result:",a/b);
    //}
//catch (error) {
  //  console.log("Error:",error.message)
//}
//}
//divide(10,2)
//divide(10,0)

//Asychronous javascript

//console.log("Start")
//setTimeout(()=>{
  //  console.log("Welcome to malavika")
//},3000)
//console.log("End")

//setTimeout(()=>{
  //  console.log("Welcome to malavika")
//},6000)

//function display(){
  //  console.log("Javascript traning")
//}
//setTimeout(display,4000)

//setTimeout(()=>{
  //  console.log("one")
//},1000)
//setTimeout(()=>{
  //  console.log("Two")
//},2000)
//setTimeout(()=>{
  //  console.log("Three")
//},3000)
//setTimeout(()=>{
  //  console.log("Four")
//},4000)
//setTimeout(()=>{
  //  console.log("Five")
//},5000)
//setTimeout(()=>{
  //  console.log("Six")
//},6000)
//setTimeout(()=>{
  //  console.log("Seven")
//},7000)
//setTimeout(()=>{
  //  console.log("Eight")
//},8000)
//setTimeout(()=>{
  //  console.log("Nine")
//},9000)
//setTimeout(()=>{
  //  console.log("Ten")
//},10000)
//console.log("Start")
//console.log("End")

//function display(callback){
  //console.log("Welcome to javascript class")
  //callback()
//}
//function message(){
  //console.log("JAvasript function")
//}
//display(message)

//function addition(a,b,callback){
  //let answer=a+b
  //callback(answer)
//}
//function display(value){
  //console.log("Total:",value)
//}
//addition(20,20,display)

//function calculation(a,b,callback){
  //callback(a,b)
//}
//calculation(10,5,(X,y)=>{
  //console.log("Addition:",X+y)
  //console.log("Multiple:",X*y)
  //console.log("Division:",X/y)
//})

//console.log("Order Started")
//setTimeout(()=>{
  //console.log("Order Placed")
  //setTimeout(()=>{
    //console.log("Payment completed")
    //setTimeout(()=>{
     // console.log("Food Preparing")
      //setTimeout(()=>{
        //console.log("Food Delivered")
      //},6000)
    //},5000)
  //},4000)
//},3000)

//let promise=new Promise((resolve, reject) => {
  //resolve("Promise Success")
  
//})
//promise.then((answer)=>{
  //console.log(answer)
//})
//let promise=new Promise((resolve, reject) => {
  //let age=15;
  //if(age>=18){
    //resolve("Eligible")
  //}
  //else{
    //reject("Not Eligible")
  //}
//})
//promise.then((answer)=>{
  //console.log(answer)
//})

//let promise=new Promise((resolve, reject) => {
  //let age=15;
  //if(age>=18){
    //resolve("Eligible")
  //}
  //else{
    //reject("Not Eligible")
  //}
//})
//promise
//.then((answer)=>{
  //console.log(answer)
//})
//.catch((error)=>{
 // console.log(error)
//})

//let promise=new Promise((resolve, reject) => {
  //setTimeout(()=>{
    //resolve("Date Recevied")
  //},3000)
//})
//console.log("Start")
//promise.then((answer)=>{
 // console.log(answer)
//})
//console.log("End")

 let Promise1 = new Promise((resolve, reject) => {
  resolve(10);
});

Promise1
  .then((answer) => {
    console.log(answer); 
    return answer + 10;
  })
  .then((answer) => {
    console.log(answer); 
    return answer + 10;
  })
  .then((answer) => {
    console.log(answer); 
  })
  .catch((error) => {
    console.log("Error: " + error);
  });