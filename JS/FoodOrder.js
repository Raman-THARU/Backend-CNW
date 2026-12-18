// WAP to simulate an online food system using callback function(search,order,payment)

// function searchFood(item, cb1) {
//     console.log(`Searching start for ${item}......`)
//     setTimeout(() =>{
//         let data = `list of ${item}`
//         cb1(item, data)
//     }, 3000)
// }

// function orderFood(item, cb2) {
//     console.log(`Select: ${item}`)
//     setTimeout(() => {
//         let id = Math.floor(Math.random() * 99999999)
//         cb2(item, id)
//     }, 8000)
// }

// function payment(item, id, cb3) {
//     console.log(`Payment starting for ${item} with id no.${id}`);
//     setTimeout(() =>{
//         let status = Math.random() > 0.5
//         cb3(status)
//     }, 5000)
// }

// searchFood("Burger", (data, result) => {
//     console.log(result)
//     orderFood(data, (data1, orderID) => {
//         console.log(`Order created succesfully with id no : ${orderID}`)
//         payment(data1, orderID, (status) => {
//             console.log(`payment Status: ${status ? 'Payment Succesfully' : 'Payment Failed'}`)
//         })
//     })
// })

// WAP to simulate an online food system using Promise function(search,order,payment)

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

// Promise


searchFood("Burger")
.then((data1) => {
    console.log(data1.data)
    return orderFood(data1.item)
})
.then((data2) => {
    console.log(`Order created successfully with id no:${data2.id}`)
    return payment(data2.item, data2.id)
})
.then((data3) => {
    console.log(`Payment Status: Payment Successfully`)
})
.catch((error) => {
    console.log(`Error: Payment Failed for ${error.item}`)
    if (error.id) {
        console.log(`Order Id: ${error.id}`)
    }
    if(!error.status) {
        console.log(`Payment Status: ${!error.status && "Failed"}`)
    }
})

.finally(() => {
    console.log("Ordering process completed!")
});