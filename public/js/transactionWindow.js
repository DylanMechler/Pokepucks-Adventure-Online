// Modal Control for Digipog Transaction Window
var transactionWindow = document.getElementById("transactionWindow");

var transactionButton = document.getElementById("transactionButton");

var closeTransactionWindow = document.getElementById("closeTransactionWindow");

transactionButton.onclick = function() {
    transactionWindow.style.display = "block";
}

closeTransactionWindow.onclick = function() {
    transactionWindow.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == transactionWindow) {
        transactionWindow.style.display = "none";
    }
}

// Handle Digipog Transaction