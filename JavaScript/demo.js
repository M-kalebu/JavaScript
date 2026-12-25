// console.log("Hello world!")
// window.alert("fill out this messageṇ")
// this.alert("Your notification now on")

// console.log(`I am
// Learning
// Javascript
// From
// Suresh tech youtube channel `);

// console.log(Number.MIN_SAFE_INTEGER);
// console.log(Number.MAX_SAFE_INTEGER)

// let a = "100";

// let result = String(a);

// console.log(result);

// let b = 0;

// let final = Boolean(b);

// console.log(final)

// let value = 40;
// this.alert(value)
// console.log(value)

// let name = "kalebu";
// let age = 22;
// console.log(age)
// age = age + 1;
// console.log(`${name}'s age is ${age}`);

// let isSubscribed = prompt("Have you subscribed our youtube chaneel")
// isSubscribed == "yes"
// ?console.log("Thank You")
// :console.log("Please subscribe")


// let weight = Number(prompt("Enter your weight"));
// let height = Number(prompt("Enter your height"));

// console.log(weight)
// console.log(height)

// let heightInMeters = height / 100;

// const BMI = (weight / heightInMeters**2);

// console.log(BMI); 

// class student{
//     name = "kalebu";
//     age = 23;

//     study(){
//         console.log("B.Tech")
//     }
// }

// let student1 = new student();

// console.log(student1.name)
// console.log(student1.age)

// student1.study()

// class student{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     display(){
//         console.log(`My name is ${this.name}`)
//         console.log(`My age is ${this.age}`);
//     }
// }

// let student1 = new student("kalebu",23)

// console.log(student1.name)
// console.log(student1.age)

// student1.display();

// class person{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     eat(){
//         console.log(`${this.name} is eating`)
//     }

//     sleeping(){
//         console.log(`${this.name} is sleeping`)
//     }
// }

// const person1 = new person("kalebu",23);

// person1.eat();
// person1.sleeping()

// class BankAccount{
//     constructor(name,balance){
//         this.name = name;
//         this.balance = balance;
//     }
//     deposit(amount){
//         this.balance += amount;
//         console.log(`Balance: ${this.balance}`)
//     }
//     withdraw(amount){
//         this.balance -= amount;
//         console.log(`Balance: ${this.balance}`)
//     }
// }

// let account1 = new BankAccount("kalebu",12000)

// account1.deposit(Number(prompt("Enter your deposit amount")));
// account1.withdraw(Number(prompt("Enter your withdraw amount")));

// class Animal{
//     eat(){
//         console.log("Animal is eating")
//     }

// }

// class dog extends Animal{
//     bark(){
//         console.log("Dog is barking")
//     }
// }

// let dog1 = new dog();

// dog1.eat()
// dog1.bark()

// let name = "kalebu";
// let age = 23;
// let address = "CTRI,Rajahmundry"

// console.log(name);
// console.log(age)
// console.log(address)

// const student1 = {
//     name : "kalebu",
//     age : 23,
//     address: "CTRI, Rajahmundry.",
// };

// console.log(student1)
// delete student1.age
// console.log(student1)
// student1.phoneNumber = 7771118886;
// console.log(student1)
// console.log(`${student1.name} is from ${student1.address}`)
// student1.address = "Gudivada,Vijayawada";

// console.log(student1)

class bankAccount{
    constructor(name,balance){
        this.name = name;
        this.balance = balance;
    }
    deposit(amount){
        this.balance += amount;
        console.log(`Balance: ${this.balance}`)
    }
    withdraw(amount){
        this.balance -= amount;
        console.log(`Balance: ${this.balance}`)
    }
}

const Employe1 = new bankAccount("kalebu",5000);

(Employe1.deposit(Number(prompt("Enter your deposit amount"))))
(Employe1.withdraw(Number(prompt("Enter your withdrawl amount"))))