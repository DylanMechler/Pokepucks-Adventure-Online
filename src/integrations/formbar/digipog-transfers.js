const FORMBAR_URL = process.env.FORMBAR_BASE_URL;
const FORMBAR_API_KEY = process.env.FORMBAR_API_KEY;
const io = require("socket.io-client");
const socket = io(FORMBAR_URL, {
    extraHeaders: {
        api: FORMBAR_API_KEY
    }
});

socket.on("connect", () => {
    console.log("Connected to server");
    socket.on("userPurchase", (purchaseType, userPin) => {
        console.log(`User made a purchase: ${purchaseType}`);
        // Handle the purchase logic based on the purchaseType
        let purchaseCost = 0;
        let points = 0;
        switch (purchaseType) {
            case "mini":
                purchaseCost = 5;
                points = 25;
                break;
            case "small":
                purchaseCost = 10;
                points = 50;
                break;
            case "medium":
                purchaseCost = 20;
                points = 100;
                break;
            case "large":
                purchaseCost = 100;
                points = 500;
                break;
            case "mega":
                purchaseCost = 200;
                points = 1000;
                break;
            default:
                console.log("Unknown purchase type.");
                break;
        }
        let data = {
            from: "USER_ID", // Replace with actual user ID
            to: "POG_POOL_ID", // Replace with actual pog pool ID
            amount: purchaseCost,
            reason: `Purchase of ${purchaseType} package for ${points} points`,
            pin: userPin // The PIN provided by the user
        }
    });
});