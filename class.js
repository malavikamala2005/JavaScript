class Student{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    display(malavika){
        console.log("Name:"+this.name);
        console.log("Age:"+this.age);
    }
}
let Student1=new Student("mala",20);
let Student2=new Student("Suriya",28);
let Student3=new Student("Sivaranjani",17);
Student1.display();
Student2.display();
Student3.display();

