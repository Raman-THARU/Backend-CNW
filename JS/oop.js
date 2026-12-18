//------------------------------------ Object based Function ------------------------------------
// An object can contain properties and methods. A method can access object properties using the this keyword.

// let object = {
//     username: "Hello",
//     email: "test@gmail.com",
//     printName() {
//         return this.username
//     }
// }
// console.log(object.printName())

//------------------------------------ Function based Constructer ------------------------------------
// A constructor function is used to create multiple objects with the same properties and methods using the new keyword.

// function Product(a, b){
//     this.name = a
//     this.email = b
//     this.printName = function () {
//         return this.name
//     }
// }
// let p1 = new Product("Hello", "test@gmail.com")
// const a =p1.printName()
// console.log(a)

//------------------------------------ Object-Based Encaptulation ------------------------------------
// Object.create() creates a new object using another object as its prototype.

// let obj1 = {a:5}
// console.log(obj1)
// let obj2 = Object.create(obj1)
// console.log(obj2.ab)


//------------------------------------ Class-to-Class Encaptulation ------------------------------------
// A class is a blueprint for creating objects. It defines properties and methods that its objects can use.

// class Product{
//     constructor(a, b){
//         this.name = a
//         this.email = b
//     }
//     getInfo(){
//         return this.name
//     }
// }
// let p1 = new Product("Hello", "test@gmail.com")
// const a = p1.getInfo()
// console.log(a)

// ------------------------------------ Encapsulation Method ------------------------------------
// Encapsulation means wrapping data and methods together in a class and controlling access to the data.
// # to make value private

// class Account {
//     #balance = 100
//     deposit(a){
//         this.#balance += a
//     }
//     getBalance() {
//         return this.#balance
//     }
// }
// const acc = new Account()
// acc.deposit(1000)
// console.log(acc.getBalance())

// ------------------------------------ Abstraction Method ------------------------------------
// Abstraction means hiding complex implementation details and showing only the necessary functionality to the user.

// class Car {
//     #startEngine() {
//         console.log("Engine is running.......");
//     }

//     start() {
//         this.#startEngine();
//         console.log("Car started......")
//     }
// }

// const car = new Car()
// car.start();

// ------------------------------------ Prototype Inheritance ------------------------------------
// Obj-to-obj
//------------------------------------ Object-Based Inheritance ------------------------------------


// const a ={
//     greet:function () {
//         return "Hello"
//     }

// }
// const b = {
//     name:"Ram"
// }
// a._proto_ = b
// console.log(a.name)

// c = [] + {}
// [object] = JSON

//------------------------------------ Class-to-Class Inheritance ------------------------------------

// class A{ }
// class B extends A{ }
// const c = new B()
// c.method()
// c.attri

//------------------------------------ Single Inheritance ------------------------------------
//------------------------------------ Method Overiding ------------------------------------
// one parent to one child

// class A{
//     eat() {
//         console.log("first.")
//     }
// }
// class B extends A{
//     eat() {
//         console.log("first2...") 
//     }
// }   
// const c = new B()
// c.eat()

//------------------------------------ Method Overloading ------------------------------------

// class Cal{
//     add(...a){
//         let total = 0
//         a.forEach((e) => {
//             total += e
//         })
//         return total
//     }
// }
// const c1 = new Cal()
// console.log(c1.add(10,20,30))

// ------------------------------------ Encapsulation ------------------------------------

//  Information hiding
//  Objects contain their own data and algorithms

// ------------------------------------ Inheritance ------------------------------------

//  Writing reusable code
//  Objects can inherit characteristics from other objects

// ------------------------------------ Polymorphism ------------------------------------

// Polymorphism means the ability to take more than one form. 
//  A single name can have multiple meanings depending on its context

// ------------------------------------ Inheritance Type ------------------------------------ 

// The mechanism of deriving a new class from an old one is called inheritance or derivation. The old class is referred to as the base class and the new one is called the derived class or sub-class.

// --------------------- Single ---------------------

// one derived class inherits from only one base class. It is the most simplest form of Inheritance.
// A (Parent Class) ➡️ B (Child Class)

// --------------------- Multi-level --------------------- 

// In this type of inheritance the derived class inherits from a class, which in turn inherits from some other class. The Super class for one, is sub class for the other.
// A(Base Class) ➡️ B(Intermediatory Class) ➡️ C (Derived Class)

// class A {
//     eat2(){
//         console.log("Eating2")
//     }
// }
// class B extends A {
//     eat1() {
//         console.log("Eating1")
//     }
// }
// class C extends B {
//     eat() {
//         console.log("Eating....")
//     }
// }
// const p = new C()
// p.eat2()
// p.eat1()
// p.eat()


// --------------------- Multiple --------------------- 
// In this type of inheritance a single derived class may inherit from two or more than two base classes.
//     A(Parent)  B(Parent)
//     |          |
//     └──↓    ↓──┘
//          C(Child)

// First Parent
// const Father = {
//     fatherSkill() {
//         console.log("Father knows wood cutting")
//     }
// }
// Second Parent
// const Mother = {
//     motherSkill() {
//         console.log("Mother knows driving")
//     }
// }
// Child
// const Child = Object.assign({}, Father, Mother)

// Create object
// Child.fatherSkill()
// Child.motherSkill()

// class A {
//     eat2(){
//         console.log("Eating2")
//     }
// }
// class B {
//     eat1() {
//         console.log("Eating1")
//     }
// }
// class C extends A {
//     eat() {
//         console.log("Eating....")
//     }
// }

// C.prototype.eat1 = B.prototype.eat1
// const p = new C()
// p.eat()
// p.eat1()
// p.eat2()

// --------------------- Hybrid --------------------- 
// Hybrid inheritance is combination of two or more inheritances such as single,multiple,multilevel or Hierarchical inheritances.
//     A ── B     C
//     |    |     |
//     └──↓ ↓  ↓──┘
//          D

// class A {
//     eat2() {
//         console.log("Eating2")
//     }
// }
// class B {
//     eat1() {
//         console.log("Eating1")
//     }
// }

// class C extends A {
//     eat() {
//         console.log("Eating....")
//     }
// }

// Combining methods from B to C
// Object.getOwnPropertyNames(B.prototype).forEach(method => {
//     if(method !== "constructor") {
//         C.prototype[method] = B.prototype[method]
//     }
// })
// const p = new C()

// p.eat()
// p.eat1()
// p.eat2()

// --------------------- Hierarchical ---------------------
// Inheriting is a method of inheritance where one or more derived classes is derived from common base class.
//             A(Parent)
//           | | |
//        |──┘ | └──|
//        ↓    ↓    ↓
//        B    C    D
//          (Childs)

// class A {
//     eat2(){
//         console.log("Eating2")
//     }
// }
// class B extends A {
//     eat1() {
//         console.log("Eating1")
//     }
// }
// class C extends A {
//     eat() {
//         console.log("Eating....")
//     }
// }
// const p = new C()
// const p1 = new B()
// p1.eat2()
// p1.eat1()
// p.eat()

// --------------------- Multipath ---------------------
// A derived class with two base classes and these two base classes have one common base class is called multipath inheritance.
//       A(Grand Parent)
//      / \
//     /   \
//    B     C(Parents)
//     \   /
//      \ /
//       D(Child)


// --------------------------------- Inheritance Mechanishm ----------------------------------- 
// In JavaScript, Prototype Inheritance, Constructor Function Inheritance, and Class Inheritance are ways to implement inheritance.


// --------------------- Prototype Inheritance --------------------- 
// Prototypal inheritance means an object can inherit properties and methods from another object through its prototype.
// Object.create()

// Important points:
// - Uses Object.create().
// - Inheritance happens through the prototype chain.
// - Objects can share methods.

// let obj1 = {
//     sound() {
//         console.log("first")
//     }
// }
// let obj2 = Object.create(obj1)
// obj2.sound()


// --------------------- Constructor Function Inheritance --------------------- 
// Constructor function inheritance is a mechanism where constructor functions and prototypes are used to inherit properties and methods from a parent constructor function.
// Functions + prototypes
// Using constructor functions, call(), and prototypes to share properties and methods between objects.

// Important points:
// - Uses constructor functions.
// - Uses call() to inherit parent properties.
// - Uses Object.create() to inherit parent methods.
// - Commonly used before ES6 classes.

function C(ca) {
    this.ca = ca
    return ca
}
function A(a, b, c) {
    this.a = a
    this.b = b
    C.call(this, c)
}
C.prototype.printHello = function () {
    console.log("first", this)
}
A.prototype = Object.create(C.prototype)
let obj = new A(1, 2, 3)
obj.printHello()

// --------------------- Class Inheritance --------------------- 
// Class inheritance is a mechanism where one class inherits properties and methods from another class using the extends keyword.
// extends + super

// Important points:
// - Introduced in ES6 (2015).
// - Uses class to create classes.
// - Uses extends for inheritance.
// - Uses super() to call the parent constructor.
// - Classes use prototypes internally.


// Feature	    Prototype	       Constructor Function	   Class
// Main syntax	Object.create()	   Functions	           class
// Inheritance	Prototype chain	   Prototype chain	       Prototype chain
// extends	    No	               No	                   Yes
// super()	    No	               No	                   Yes
// ES6	        Not required	   Not required	       Introduced in ES6

// Keyword / Method	    Purpose
// Object.create()	    Creates an object with a specified prototype
// call()	            Calls a function with a specified this value
// prototype	        Provides methods and properties shared by constructed objects
// extends	            Creates a child class
// super()	            Calls the parent constructor
// new	                Creates an instance of a constructor or class