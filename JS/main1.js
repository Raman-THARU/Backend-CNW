// ------------------------------------ Nested/Inner Function ------------------------------------ 
// A nested function is a function declared inside another function.
// - Outer function: The function that contains another function.
// - Inner function: The function declared inside the outer function.
// - An inner function can access variables declared in its outer function. This is called lexical scope.

// function hello(){
//     const data ="Welcome"
//     function hello2(){
//         const name = "Ram";
//         {
//             var a = 0
//         }
//         console.log(`${data}\t${name}\t${a}`)
//     }
//     hello2()
// }
// hello()

// ------------------------------------  Callback Function ------------------------------------ 
// A callback function is a function passed as an argument to another function and executed by that function.

// function fun1(a){
//     const c = 10
//     console.log("test1", a)
//     a(c)
// }
// function fun2(b){
//     console.log("test2", b)
// }
// fun1(fun2)

// ------------------------------------ Hoisting Function ------------------------------------ 
// Hoisting is JavaScript's behavior of processing declarations before executing code.
// Function declarations can be called before they appear in the source code.

// fun1(fun2)

// function fun1(a){
//     const c = 10
//     console.log("test1", a)
//     a(c)
// }
// function fun2(b){
//     console.log("test2", b)
// }

// ------------------------------------ Closures Function ------------------------------------ 
// A closure is created when an inner function remembers and accesses variables from its outer function, even after the outer function has finished executing.
// Why are closures useful?
// - Data privacy
// - Maintaining state
// - Creating counters
// - Event handlers
// - Function factories

// {
//     function counter(){
//         let count = 0
//         return function () {
//             count ++
//             console.log(count)
//         }
//     }
//     let data = counter()
//     data()
// }

// Although fun1() and fun2() are written after the function call, JavaScript allows these function declarations to be called before their definitions.

// Function type	                    Hoisting behavior
// Function declaration	                Can be called before declaration
// Function expression with let	        Cannot be accessed before initialization
// Function expression with const	    Cannot be accessed before initialization
// Function expression with var	        Variable is hoisted as undefined

// ------------------------------------ Coercion  Function ------------------------------------ 
// Type coercion means JavaScript automatically or manually converts one data type into another.
// There are two types:
// 1. Implicit coercion: JavaScript automatically converts the data type.
// 2. Explicit coercion: The developer manually converts the data type using functions such as Number(), String(), and Boolean().

{
    let a = 1 + [] + 0
    console.log(a)
    console.log(typeof a)
    let b = {} + []
    console.log(b)
    console.log(typeof b)
    let c = [] == false
    console.log(c)
    console.log(typeof c)
    let d = 10 - "4"
    console.log(d)
    console.log(typeof d)
    let e = true + 2
    console.log(e)
    console.log(typeof e)
    let f = null === undefined
    console.log(f)
    console.log(typeof f)
    let g = NaN == NaN
    console.log(f)
    console.log(typeof f)
    console.log(isNaN(NaN))
    console.log([] + false - null + true)
}

// A. Number + Empty Array
// - [] converts to an empty string "".
// - 1 + "" becomes "1".
// - "1" + 0 becomes "10".

// B. Object + Array
// - An ordinary object converts to "[object Object]".
// - An empty array converts to "".
// - String concatenation produces "[object Object]".

// C. Empty Array == False
// JavaScript performs type conversion during loose equality (==).
// - [ ] converts to "".
// - "" converts to 0.
// - false converts to 0.
// - Therefore, 0 == 0 is true.

// Remember:
// - == compares values after possible type conversion.
// - === compares values without type conversion.

// D. Number - String
// The subtraction operator converts "4" into the number 4.

// E. Boolean + Number
// In numeric operations:
// Boolean	Number
// true	    1
// false	0

// F. Null === Undefined
// null and undefined are different values and different types.

// G. NaN == NaN
// Explanation:
// - NaN means Not-a-Number.
// - NaN is not equal to itself.
// - isNaN() checks whether a value is NaN after conversion.

// H. Array + Boolean - Null + Boolean

// Complete Type Coercion Revision Table

// Expression	             Output	             Type
// 1 + [] + 0	            """10"""	         string
// {} + []	          """[object Object]"""	     string
// [] == false	             true	             boolean
// "10 - ""4"""               6	                 number
// true + 2   	              3  	             number
// null === undefined	    false	             boolean
// NaN == NaN	            false	             boolean
// isNaN(NaN)	             true	             boolean
// [] + false - null + true	 NaN	             number