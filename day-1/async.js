
// import fs from "fs";



// let number = Math.random()

// setTimeout(() => {
//         number +=1
//         console.log(number);
//     setTimeout(() => {
//             number /= 5
//             console.log(number);
//             setTimeout(() => {
//                 number *= 6
//                 console.log(number);
//                 setTimeout(() => {
//                     number += 3*3
//                     console.log(number);
//                 }, 5000)

//             }, 5000)

//         }, 5000)
 
// }, 5000)

// 1.1
// function getUserName(callback) {
//     setTimeout(() => {
//         let userName = "Moshe"
//         callback(userName)
//     }, 1000)
//     ;
// }
// getUserName(name => {
//     console.log("User name is: " + name);
// })

// 1.2
// function loadScore(callback) {
//     setTimeout(() => {
//         let score = 85
//         callback(score)
//     }, 1500)
// }
// loadScore((x) => {
//     console.log("loaded score: " + x);
// })
// console.log("End of script");

// 11.3

// function checkLogin(callback) {
//     setTimeout(() => {
//         const isLoggedIn = true
//         callback(isLoggedIn)
//     }, 2000)
// }
// checkLogin((boll) => {
//     if (boll) {
//         console.log("User is logged in");
//     }
//     else {
//         console.log("User is NOT logged in");
//     }
// })

// 1.4

// function getProductPrice(productId, callback) {
//     setTimeout(() => {
//         const price = 99.9
//         callback(price)
//     }, 1200);
// }
// getProductPrice(123, (p) => {console.log("Price for product " + 123 + " is: " + p);
// })
// console.log("Requesting product price");

// 1.5
// function loadConfig(callback) {
//     setTimeout(() => {
//         let config = {
//             env: "dev",
//             debug: true
//         }
//         callback(config)
//     }, 500)
// }
// loadConfig((obj) => {
//     console.log("Config loaded");
//     console.log(obj);
    
// })

// 1.6
// function addAsync(a, b, callback) {
//     setTimeout(() => {
//         let sum = a + b
//         callback(sum)
//     }, 1000)
// }
// addAsync(5, 7, (s) => {console.log("sum is: ", s);
// })

// 1.7
// function getFirstAsync(array, callback) {
//     setTimeout(() => {}, 700);
//     const element = array[0]
//     callback(element)
// }
// getFirstAsync(["a","b","c"], (e) => {console.log("First: " + e);
// })

// 1.10
// function doubleAsync(value, callback) {
//     setTimeout(() => {
//         let result = value * 2
//         callback(result)
//     }, 300);
// }
// doubleAsync(10, (r) => {console.log("Result: " + r);
// })



import fs from "fs"

// 2.1
// const data = "Hello from async writeFile" 
// fs.writeFile("./note.txt", data, (err) => {
//     if (err) {
//         return err
//     }
//     console.log("File written successfully");
    
// })

// 2.2
// fs.readFile("./note.txt", 'utf-8', (err, data) => {
//     if (err) {
//         return `"Error reading file" ${err}`
//     }
//     console.log("Content: " + data);
    
// })

// 2.3
// fs.appendFile("note.txt", "\nNew line added", (err) => {
//     if (err) {
//         return err; 
//     }
//     console.log("Line appended");
    
// })

// 2.4
// fs.mkdir("logs", (err) => {
//     if (err) {
//         return console.log(err);   
//     }
//     console.log("Directory 'logs' created");
    
// })

// 2.5
// fs.writeFile("logs/log.txt", "First log line", (err) => {
//     if (err) {
//         throw new Error("Error creating log file", err)
//     }
//     console.log("Log file created");
    
// })

// 2.6
// fs.readdir("logs", (err, file) => {
//     if (err) {
//         console.error("oops", err)
//         return
          
//     }
//     console.log("Files in logs: ", file);
    
// })

// 2.7
// fs.stat("./note.txt", (err, stats) => {
//     if (err) {
//         console.log("Error getting stats")
//         return
//     }
//     console.log("Is file: " + stats.isFile() + ", Size: " + stats.size);
    
// })

// 2.8
// fs.unlink("logs/log.txt", (err) => {
//     if (err) {
//     console.log(err);
//     return
//     }
//     console.log("log.txt deleted");
    
// })

// 2.9

fs.mkdir("data", (err) => {
    if (err) {
        console.log(err);
        return
    }
    fs.writeFile("data/info.txt", "Some info", (err) => {
        if (err) {
            console.log(err);
            return
        }
        console.log("write sexcide!");
        
    })
})