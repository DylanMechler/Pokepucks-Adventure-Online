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

// Handle Transactions
const purchaseButtons = document.querySelectorAll(".pointPurchase");
var purchaseCost = 0;
var points = 0;

purchaseButtons.forEach(button => {
    button.onclick = function() {
        const purchaseType = this.getAttribute("data-purchaseType");
        // Handle the purchase logic based on the purchaseType
        console.log(`Purchase type selected: ${purchaseType}`);
        switch (purchaseType) {
            case "miniPurchase":
                console.log("Mini Purchase logic goes here.");
                purchaseCost = 5; // Example cost for mini purchase
                points = 25; // Example points for mini purchase
                break;
            case "smallPurchase":
                console.log("Small Purchase logic goes here.");
                purchaseCost = 10; // Example cost for small purchase
                points = 50; // Example points for small purchase
                break;
            case "mediumPurchase":
                console.log("Medium Purchase logic goes here.");
                purchaseCost = 20; // Example cost for medium purchase
                points = 100; // Example points for medium purchase
                break;
            case "largePurchase":
                console.log("Large Purchase logic goes here.");
                purchaseCost = 50; // Example cost for large purchase
                points = 500; // Example points for large purchase
                break;
            case "megaPurchase":
                console.log("Mega Purchase logic goes here.");
                purchaseCost = 100; // Example cost for mega purchase
                points = 1000; // Example points for mega purchase
                break;
            default:
                console.log("Unknown purchase type.");
        }
    }
});
