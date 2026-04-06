// Admin credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "1234";

let userData = null;

// Login
function loginAdmin() {
    const user = document.getElementById("adminUser").value;
    const pass = document.getElementById("adminPass").value;

    if (user === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("adminDashboard").style.display = "block";
        loadUser();
    } else {
        alert("Wrong admin credentials");
    }
}

// Load user from your main app storage
function loadUser() {
    userData = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!userData) {
        alert("No user logged in on main app");
        return;
    }

    document.getElementById("name").innerText = userData.name;
    document.getElementById("accNo").innerText = userData.accountNumber;
    document.getElementById("balance").innerText = userData.balance;
}

// Update balance (THIS is the connection)
function updateBalance() {
    const newBal = document.getElementById("newBalance").value;

    if (newBal === "") {
        alert("Enter a value");
        return;
    }

    userData.balance = parseFloat(newBal);

    // Save back to SAME storage your app uses
    localStorage.setItem("loggedInUser", JSON.stringify(userData));

    document.getElementById("balance").innerText = userData.balance;

    alert("Balance updated successfully ✅");
}