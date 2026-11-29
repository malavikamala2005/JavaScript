//varible -let  and const
let StudentName="Malavika"
console.log(StudentName)
StudentName="Suriya"
console.log(StudentName)

const collageName="Sree Abiraami Arts And Science collage"
console.log(collageName)
const age=20
console.log(age)

function display(name="Guest"){
    console.log("Welcome to " +name)
}
display("malavika")
display("suriya")
display()

//function add(a=0,b=0){
  //  console.log(a+b)
//}
//add(10,20)
//add()
//add(20)

//Arrow function
//function add(a,b){
  //  return a+b
//}
//console.log(add(40,10))


//const add=(a=0,b=0)=>{return a+b}
//console.log(add(10,30))
//console.log(add(50,90))
//console.log(add())

//const mul=(a,b,c)=>a*b*c
//console.log(mul(5,5,5))

const square=(n)=>n*n
console.log(square(10))

const message=()=>"welcome to credo"
console.log(message())

//let odd=[1,3,5,7,9]
//let even=[2,4,6,8,10,...odd]
//console.log(even)
//let answer=[...odd,...even]
//console.log(answer)

let student={
    name:"malavika",
    age:20
}
let copydata={
    ...student,
    city:"vellore"
}
console.log(copydata)

//rest parameter(...)
//function add(a,b,c,...d){
  //  console.log(a)
    //console.log(b)
    //console.log(c)
    //console.log(d)
//}
//add (1,2,3,4,5,6,7,8,9,10)

//sum of number
function addition(...numbers){
    let total=0
    for(let n of numbers){
        total+=n;
        //total=total+n
    }
    return total

}
console.log(addition(10,20,30,40,50,60,70,80,90,100,100))
console.log(addition(1,2,3,4,8,9,3))

//find maximum number
function maxmium(...number){
    return Math.max(...number)
}
console.log(maxmium(1,2,3,4,5,9))

//function display(first,...other){
   // console.log(first)
    //console.log(other)
    
//}
//display("malavika","suriya","ammu","sivaranjani")

//template literals
let name="malavika"
let ag=20
console.log(`my name is ${name}."my ag is ${ag}"`)

let a=10
let b=20
console.log(`Total:${a+b}`)

let messages=`welcome to malavika
thank you 
for coming the my home town
let welcome to the my village`
console.log(messages)

//import { add, sub, mul, checknumber }from"./math.js";
//console.log(add(10,10))
//console.log(sub(10,2))
//console.log(mul(10,2))
//checknumber(0)


//class students{
  //  display(){
    //    console.log("Welcome to suriya")
    //}
//}
//let S1= new students()
//S1.display()


//class students{
  //  constructor(name,age){
    //    this.name=name
      //  this.age=age
   // }
    //display(){
      //  console.log("Name-",this.name)
        //console.log("Age-",this.age)
    //}
//}
//let s1=new students("Suriya",28)
//console.log(s1)
//let s2=new students("malavika",20)
//console.log(s2)


//class employee{
  //  constructor(id,name,salary){
    //    this.id=id
      //  this.name=name
        //this.salary=salary
    //}
    //display(){
      //  console.log(this.id,this.name,this.salary)
    //}
//}
//let s1=new employee(1,"malavika",50000)
//s1.display()
//let s2=new employee(2,"suriya",60000)
//s2.display()

//class Animal{
  //  eat(){
    //    console.log("Animal is eating")
   //}
//}
//class Dog extends Animal{
  //  bark(){
    //    console.log("Dog is Barking")
    //}
//}
//let d1=new Dog()
//d1.eat()
//d1.bark()

//class person{
    //constructor(name){
  //      this.name=name
    //}
    //display(){
      //  console.log("Name:",this.name)
    //}

//}
//class students extends person{
  //  constructor(name,course){
    //    super(name)
      //  this.course=course
    //}
    //show(){
      //  console.log("Course:",this.course)
    //}
//}
//let s1=new students("malavika","fullstack")
//s1.display()
//s1.show()

class animal{
    sound(){
        console.log("animal marks a sounds")
    }
}
class Dog extends animal{
    sound(){
        super.sound()
        console.log("Dog Barks")
    }
}
let D1=new Dog()
D1.sound()