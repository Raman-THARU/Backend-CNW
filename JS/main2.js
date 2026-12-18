// Inside callback function, the first parameter is the text, and the second parameter is a callback function that can be executed after the main function completes its task. In this case, the callback function is defined as an anonymous function named 'cb'.

// function hello(text,a){
//     console.log(text, a("Inside data"))
// }
// hello("123", function cb (i){
//     return 0 + i
// })

// SetTimeout function is used to delay the execution of a function by a specified amount of time. In this case, the function 'hello' is called after a delay of 2000 milliseconds (2 seconds).

// console.log(0)
// setTimeout(function(){
//     console.log(1)
// }, 0)
// console.log(2)

// Set Interval function is used to repeatedly execute a function at specified intervals. In this case, the function 'hello' is called every 1000 milliseconds (1 second).

// setInterval(function(){
//     console.log(1)
// }, 500)

// Killer interval function is used to stop the execution of a function that was set to run at intervals. In this case, the function 'hello' is stopped after 5000 milliseconds (5 seconds).

// let i = 0
// let interval = setInterval(function(){
//     console.log(1, i++)
//     if (i === 5){
//         clearInterval(interval)
//     }
// }, 500)


