var FORMBAR_POOL_ID = process.env.FORMBAR_POOL_ID

export function manageTransaction(transactionType, userPin) {
    var pointAmount;
    var transactionReady = false;
    var transactionDetails;
    switch (transactionType) {
            case "mini":
                console.log("Mini");
                transactionDetails = {
                    from: { id: "userID", type: "user" },
                    to: { id: FORMBAR_POOL_ID, type: "pool" },
                    amount: 5,
                    reason: "Mini Point Pack Purchase",
                    pin: userPin
                };
                pointAmount = 25;
                transactionReady = true;
                break;
            case "small":
                console.log("Small");
                transactionDetails = {
                    from: { id: "userID", type: "user" },
                    to: { id: FORMBAR_POOL_ID, type: "pool" },
                    amount: 10,
                    reason: "Small Point Pack Purchase",
                    pin: userPin
                };
                pointAmount = 50;
                transactionReady = true;
                break;
            case "medium":
                console.log("Medium");
                transactionDetails = {
                    from: { id: "userID", type: "user" },
                    to: { id: FORMBAR_POOL_ID, type: "pool" },
                    amount: 20,
                    reason: "Medium Point Pack Purchase",
                    pin: userPin
                };
                pointAmount = 100;
                transactionReady = true;
                break;
            case "large":
                console.log("Large");
                transactionDetails = {
                    from: { id: "userID", type: "user" },
                    to: { id: FORMBAR_POOL_ID, type: "pool" },
                    amount: 100,
                    reason: "Large Point Pack Purchase",
                    pin: userPin
                };
                pointAmount = 500;
                transactionReady = true;
                break;
            case "mega":
                console.log("Mega");
                transactionDetails = {
                    from: { id: "userID", type: "user" },
                    to: { id: FORMBAR_POOL_ID, type: "pool" },
                    amount: 200,
                    reason: "Mega Point Pack Purchase",
                    pin: userPin
                };
                pointAmount = 1000;
                transactionReady = true;
                break;
            default:
                console.log("Unknown transaction type received.");
                transactionReady = false;
                break;
        }
        return { validTransaction: transactionReady, transactionDetails: transactionDetails, pointAmount: pointAmount };
}

// var pointAmount;

// socket.on("connect", () => {
//     socket.on("digipogTransaction", (transactionType, userPin) => {
//         var transactionReady = false;
//         var transactionDetails;
//         switch (transactionType) {
//             case "mini":
//                 console.log("Mini");
//                 transactionDetails = {
//                     from: { id: "userID", type: "user" },
//                     to: { id: FORMBAR_POOL_ID, type: "pool" },
//                     amount: 5,
//                     reason: "Mini Point Pack Purchase",
//                     pin: userPin
//                 };
//                 pointAmount = 25;
//                 transactionReady = true;
//                 break;
//             case "small":
//                 console.log("Small");
//                 transactionDetails = {
//                     from: { id: "userID", type: "user" },
//                     to: { id: FORMBAR_POOL_ID, type: "pool" },
//                     amount: 10,
//                     reason: "Small Point Pack Purchase",
//                     pin: userPin
//                 };
//                 pointAmount = 50;
//                 transactionReady = true;
//                 break;
//             case "medium":
//                 console.log("Medium");
//                 transactionDetails = {
//                     from: { id: "userID", type: "user" },
//                     to: { id: FORMBAR_POOL_ID, type: "pool" },
//                     amount: 20,
//                     reason: "Medium Point Pack Purchase",
//                     pin: userPin
//                 };
//                 pointAmount = 100;
//                 transactionReady = true;
//                 break;
//             case "large":
//                 console.log("Large");
//                 transactionDetails = {
//                     from: { id: "userID", type: "user" },
//                     to: { id: FORMBAR_POOL_ID, type: "pool" },
//                     amount: 100,
//                     reason: "Large Point Pack Purchase",
//                     pin: userPin
//                 };
//                 pointAmount = 500;
//                 transactionReady = true;
//                 break;
//             case "mega":
//                 console.log("Mega");
//                 transactionDetails = {
//                     from: { id: "userID", type: "user" },
//                     to: { id: FORMBAR_POOL_ID, type: "pool" },
//                     amount: 200,
//                     reason: "Mega Point Pack Purchase",
//                     pin: userPin
//                 };
//                 pointAmount = 1000;
//                 transactionReady = true;
//                 break;
//             default:
//                 console.log("Unknown transaction type received.");
//                 transactionReady = false;
//                 break;
//         }

//         if (transactionReady) {
//             // socket.emit("transferDigipogs", transactionDetails)
//         } else {
//             console.log("Transaction Failed: Invalid transaction type or details.");
//             let response = {
//                 success: false,
//                 message: "Invalid transaction type or details."
//             };
//             socket.emit("returnResponse", response);
//         }
//     })
// });

// socket.on("transferResponse", (response) => {
//     console.log("Transfer Response:", response);
//     if (response.success) {
//         // Add Points to User's Account
//     }
//     socket.emit("returnResponse", response);
// });