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
const miniPurchaseButton = document.getElementById("miniPurchase");
const smallPurchaseButton = document.getElementById("smallPurchase");
const mediumPurchaseButton = document.getElementById("mediumPurchase");
const largePurchaseButton = document.getElementById("largePurchase");
const megaPurchaseButton = document.getElementById("megaPurchase");

