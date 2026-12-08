socket = io();

// Modal Control for Digipog Transaction Window
const transactionWindow = document.getElementById("transactionWindow");

const transactionButton = document.getElementById("transactionButton");

const closeTransactionWindow = document.getElementById("closeTransactionWindow");

transactionButton.onclick = function() {
    transactionWindow.style.display = "block";
    transactionWindow.style.zIndex = "1000"; // Ensure the modal is on top
}

closeTransactionWindow.onclick = function() {
    transactionWindow.style.display = "none";
    transactionWindow.style.zIndex = "1"; // Reset z-index when closing
}

window.onclick = function(event) {
    if (event.target == transactionWindow) {
        transactionWindow.style.display = "none";
        transactionWindow.style.zIndex = "1"; // Reset z-index when closing
    }
}

// Handle Digipog Transactions
const purchaseButtons = document.querySelectorAll(".pointPurchase");

purchaseButtons.forEach(button => {
    button.onclick = function() {
        const purchaseType = this.getAttribute("data-purchaseType");
        let purchasePack = "";
        // Handle the purchase logic based on the purchaseType
        console.log(`Purchase type selected: ${purchaseType}`);
        switch (purchaseType) {
            // Mini Purchase-----------------------------------------------------------------------------------------------------------------------
            case "miniPurchase":
                purchasePack = "mini";
                pin = retrievePin(); // Call the function to retrieve the PIN
                pin = processPin(pin); // Process the PIN and check for validity
                if (pin !== null) {
                    console.log("Mini Emit");
                    socket.emit("digipogTransaction", purchasePack, pin); // Emit the event with the purchasePack and valid PIN
                }
                break;
            // Small Purchase----------------------------------------------------------------------------------------------------------------------
            case "smallPurchase":
                purchasePack = "small";
                pin = retrievePin(); // Call the function to retrieve the PIN
                pin = processPin(pin); // Process the PIN and check for validity
                if (pin !== null) {
                    console.log("Small Emit");
                    socket.emit("digipogTransaction", purchasePack, pin); // Emit the event with the purchasePack and valid PIN
                }
                break;
            // Medium Purchase---------------------------------------------------------------------------------------------------------------------
            case "mediumPurchase":
                purchasePack = "medium";
                pin = retrievePin(); // Call the function to retrieve the PIN
                pin = processPin(pin); // Process the PIN and check for validity
                if (pin !== null) {
                    console.log("Medium Emit");
                    socket.emit("digipogTransaction", purchasePack, pin); // Emit the event with the purchasePack and valid PIN
                }
                break;
            // Large Purchase----------------------------------------------------------------------------------------------------------------------
            case "largePurchase":
                purchasePack = "large";
                pin = retrievePin(); // Call the function to retrieve the PIN
                pin = processPin(pin); // Process the PIN and check for validity
                if (pin !== null) {
                    console.log("Large Emit");
                    socket.emit("digipogTransaction", purchasePack, pin); // Emit the event with the purchasePack and valid PIN
                }
                break;
            // Mega Purchase-----------------------------------------------------------------------------------------------------------------------
            case "megaPurchase":
                purchasePack = "mega";
                pin = retrievePin(); // Call the function to retrieve the PIN
                pin = processPin(pin); // Process the PIN and check for validity
                if (pin !== null) {
                    console.log("Mega Emit");
                    socket.emit("digipogTransaction", purchasePack, pin); // Emit the event with the purchasePack and valid PIN
                }
                break;
            default:
                console.log("Unknown purchase type.");
                break;
        }
    }
});

function retrievePin() {
    let pin = prompt("Please enter your PIN to confirm the transaction:");
    if (pin === null) {
        console.log("Transaction cancelled by user.");
        return "cancelled"; // Return an invalid value to indicate cancellation
    }
    pin = pin.trim(); // Trim whitespace from the input
    if (pin === "") {
        console.log("No PIN entered.");
        return "invalid"; // Return an invalid value to indicate empty input
    }
    pin = Number(pin); // Convert the input to a number
    return Number.isInteger(pin) ? pin : "invalid"; // Return the PIN if it's a valid integer, otherwise return "invalid"
}

function processPin(pin) {
    if (pin !== "invalid" && pin !== "cancelled") {
        return pin; // Return the valid PIN for further processing
    } else if (pin === "invalid") {
        console.log("Invalid PIN entered.");
        alert("Invalid PIN entered. PIN must only contain numbers.");
        return null; // Exit the function if the PIN is invalid
    } else if (pin === "cancelled") {
        return null; // Exit the function if the transaction is cancelled
    }
}

// Handle Transaction Response
socket.on("returnResponse", (response) => {
    console.log("Transaction Response:", response);
    if (response.success) {
        alert("Transaction Successful");
    } else {
        alert(`Transaction Failed: ${response.message}`);
    }
});
