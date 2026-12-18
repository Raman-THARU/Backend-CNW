// Async/Await
// async makes a function return a Promise.
// await waits for a Promise to settle before continuing execution

// Async
// - The async keyword is used before a function.
// - An async function always returns a Promise.
// - If the function returns a normal value, JavaScript automatically wraps it in a resolved Promise.

// Await
// - await is used inside an async function.
// - It waits for a Promise to settle.
// - If the Promise fulfills, it returns the resolved value.
// - If the Promise rejects, it throws the rejection reason.

function searchFood(item) {
    return new Promise((resolve, reject) => {
        console.log(`Searching start for ${item}............`);

        setTimeout(() => {
            let data = `list of ${item}`;
            resolve({ item, data});
        }, 3000);
    });
}

function orderFood(item) {
    return new Promise((resolve, reject) => {
        console.log(`Select: ${item}`);

        setTimeout(() => {
            let id = Math.floor(Math.random() *99999999);
            resolve({item, id});
        },8000);
    });
}

function payment(item, id) {
    return new Promise((resolve, reject) => {
        console.log(`Payment starting for ${item} with id no.${id}`);

        setTimeout(() => {
            let status = Math.random() > 0.5;

            if (status) {
                resolve({item, id, status});
            } else {
                reject({item, id, status});
            }
        }, 5000);
    })
}

async function foodOrder(item) {
    try{
        let res1 = await searchFood(item)
        console.log(res1.data)

        let res2 = await orderFood(res1.item)
        console.log(`Order Id: ${res2.id}`)

        let res3 = await payment(res2.item, res2.id)
        return res3
    } catch (error) {
        throw error
    }
    
}
foodOrder("Burger")

.then((data) => {
    console.log(`Payment Status: Payment Successfully`)
    console.log(`Item: ${data.item}`)
    console.log(`Order Id: ${data.id}`)
    
}).catch((error) => {
    console.log(`Error:Payment Failed for ${error.item}`)
    
    if (error.id) {
        console.log(`Order Id: ${error.id}`)
    }
    if (!error.status) {
        console.log(`Payment Status: ${!error.status && "Failed"}`)
    }
})