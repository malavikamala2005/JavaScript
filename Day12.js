//function register(callback){
  //  setTimeout(()=>{
    //    console.log("Student Registered");
      //  callback()
    //},2000)
//}
//function course(callback){
  //  setTimeout(()=>{
    //    console.log("course selected")
      //  callback()
    //},3000)
//}
//function payment(callback){
  //  setTimeout(()=>{
    //    console.log("payment completed")
      //  callback()
    //},4000)
//}
//function confimation(){
//setTimeout(()=>{
  //  console.log("Registration completed")
    
//},5000)
//}
//register(()=>{
  //  course(()=>{
    //    payment(()=>{
      //      confimation()
       // })
    //})
//})

//let  promise=new Promise((resolve, reject) => {
  ///  resolve("promise Success")
//})
//promise.then((result)=>{
//    console.log(result)
//})

//let promise=new Promise((resolve, reject) => {
  //  let age=25;
    //if(age>=18){
    //    console.log("Eligible")
    //}
    //else{
    //    reject("Not Eligible")
    //}
//})
//promise.then((answer)=>{
  //  console.log(answer)
//})

//let promise=new Promise((resolve, reject) => {
  //  let age=25;
    //if(age>=18){
      //  resolve("Eligible")
    //}
    //else{
      //  reject("Not Eligible")
    //}
//})
//promise.then((answer)=>{
  //  console.log(answer)
//})
//.catch((error)=>{
  //  console.log(error)
//})


//let promise=new Promise((resolve, reject) => {
  //  setTimeout(()=>{
    //    resolve("Data Received")
    //},2000)
//})
//console.log("Start")
//promise.then((answer)=>{
  //  console.log(answer)
//})
//console.log("Processing....")

//function getData(){
  //   return new Promise((resolve)=>{
     //   setTimeout(()=>{
       //     resolve("Data Recived")
        //},2000)
    //})
//}
//async function display(){
  //  console.log("Start")
   // console.log("Processing.....")
   // let  answer=await getData()
    //console.log(answer)
    //console.log("End")
//}
//display()

  //fetch("https://jsonplaceholder.typicode.com/users")
  //.then(res=>res.json())
  //.then(data=>console.log(data))

  fetch("https://fakestoreapi.com/products")
  .then(res=>res.json())
  .then(data=>console.log(data))

