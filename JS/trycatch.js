// trycatch
// try...catch is used to handle errors in JavaScript without stopping the entire program unexpectedly.
// - try: Contains code that might produce an error.
// - catch: Executes when an error occurs.
// - finally: Executes whether an error occurs or not.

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
        let res2 = await orderFood(res1.item)
        let res3 = await payment(res2.item, res2.id)
        return res3
    } catch (error) {
        console.log(`Error:Payment Failed for ${error.item}`)

        if (error.id) {
        console.log(`Order Id: ${error.id}`)
    }
    if (!error.status) {
        console.log(`Payment Status: ${!error.status && "Failed"}`)
    }
} finally {
    console.log("Work completed")
}
}
foodOrder("Burger")