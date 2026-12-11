var FORMBAR_POOL_ID = process.env.FORMBAR_POOL_ID
var FORMBAR_CLIENT_ID = process.env.FORMBAR_CLIENT_ID // Remove when adding function to get accurate user
FORMBAR_POOL_ID = parseInt(FORMBAR_POOL_ID)
FORMBAR_CLIENT_ID = parseInt(FORMBAR_CLIENT_ID) // Remove when adding function to get accurate user

export function manageTransaction(transactionType, userPin) {
    var pointAmount;
    var transactionReady = false;
    var transactionDetails;
    switch (transactionType) {
            case "mini":
                console.log("Mini");
                transactionDetails = {
                    from: { id: FORMBAR_CLIENT_ID , type: "user" }, // replace id with actual user id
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
                    from: { id: FORMBAR_CLIENT_ID , type: "user" }, // replace id with actual user id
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
                    from: { id: FORMBAR_CLIENT_ID , type: "user" }, // replace id with actual user id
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
                    from: { id: FORMBAR_CLIENT_ID , type: "user" }, // replace id with actual user id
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
                    from: { id: FORMBAR_CLIENT_ID , type: "user" }, // replace id with actual user id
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
        if (FORMBAR_POOL_ID !== NaN) {
            return { validTransaction: transactionReady, transactionDetails: transactionDetails, pointAmount: pointAmount };
        } else {
            return null
        }
}