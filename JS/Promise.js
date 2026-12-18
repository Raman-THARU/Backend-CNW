// A. Promise
// Promise is a built-in JavaScript object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value. It allows you to write asynchronous code in a more synchronous fashion, making it easier to read and maintain.
// It has three states:
// - Pending – Operation is still running.
// - Fulfilled – Operation completed successfully.
// - Rejected – Operation failed.

// B. Resolve
// resolve() indicates that the Promise operation was successful.

// C. Reject
// reject() indicates that the Promise operation failed.

// Important terms:
// Keyword	              Meaning
// Promise	              Represents an asynchronous operation
// resolve()	          Fulfills a Promise
// reject()	              Rejects a Promise
// .then()	              Handles fulfillment
// .catch()	              Handles rejection
// .finally()	          Runs after settlement, whether fulfilled or rejected

// const a = new Promise(function fun1(res,rej){
//     const data = !true;
//     if (data) {
//         res("Data connected");
//     } else {
//         rej("Data empty");
//     }
// })
// a.then((result) =>{
//     console.log(result);
// }).catch((error) =>{
//     console.log(error);
// })

// function a(){
//     return new Promise((res,rej) => {
//         setTimeout(() => {
//             res("hello1")
//         }, 3000);
//     })
// }
// a().then((result) => {
//     console.log(result);
// }).catch((error) => {
//     console.log(error);
// })

function a(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("hello1")
        }, 3000);
    })
}

function b(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            rej("hello2")
        }, 9000);
    })
}
function c(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            rej("hello3")
        }, 1000);
    })
}

// Promise.all([a(), b(), c()]).then((result) => {
//     console.log(result)
// }).catch((error) => {
//     console.log(error)
// })
// Promise.allSettled([a(), b(), c()]).then((result) => {
//     console.log(result)
// }).catch((error) => {
//     console.log(error)
// })
// Promise.race([a(), b(), c()]).then((result) => {
//     console.log(result)
// }).catch((error) => {
//     console.log(error)
// })
// Promise.any([a(), b(), c()]).then((result) => {
//     console.log(result)
// }).catch((error) => {
//     console.log(error)
// })