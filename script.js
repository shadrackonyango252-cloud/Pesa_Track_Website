const log = document.querySelector("#log")
const getStarted = document.querySelector("#getStarted")

if (log){
log.addEventListener("click", function (){
   window.location.href = "login.html"
})
}

if(getStarted){
getStarted.addEventListener("click", function (){
    window.location.href = "createAccount.html"
})
}
// SELECT HTML ELEMENTS

let menuToggle = document.getElementById("menuToggle");
let headerMenu = document.getElementById("headerMenu");


// OPEN AND CLOSE MOBILE MENU

menuToggle.addEventListener("click", () => {

    headerMenu.classList.toggle("active");

    let isOpen = headerMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // CHANGE HAMBURGER ICON

    if (isOpen) {

        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

});


// CLOSE MENU AFTER CLICKING A NAVIGATION LINK

let navLinks = document.querySelectorAll(".header-menu nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        headerMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

// Selecting HTML elements

const addExpenseLink = document.getElementById("addExpenseLink");

const expenseModal = document.getElementById("expenseModal");

const closeModal = document.getElementById("closeModal");

const cancelModal = document.getElementById("cancelModal");


// Open Modal

addExpenseLink.addEventListener("click", function(event) {

    event.preventDefault();

    expenseModal.classList.add("active");

});


// Close Modal using X button

closeModal.addEventListener("click", function() {

    expenseModal.classList.remove("active");

});


// Close Modal using Cancel button

cancelModal.addEventListener("click", function() {

    expenseModal.classList.remove("active");

});
// ADD INCOME ELEMENTS

const addIncomeLink = document.getElementById("addIncomeLink");

const incomeModal = document.getElementById("incomeModal");

const incomeForm = document.getElementById("incomeForm");

const closeIncome = document.getElementById("closeIncome");

const cancelIncome = document.getElementById("cancelIncome");


// OPEN INCOME MODAL

addIncomeLink.addEventListener("click", function(event) {

    event.preventDefault();

    incomeModal.classList.add("active");

});


// CLOSE INCOME MODAL

closeIncome.addEventListener("click", function() {

    incomeModal.classList.remove("active");

});
cancelIncome.addEventListener("click", function() {
    incomeModal.classList.remove("active");
});

// ============================================
// 1. SELECT HTML ELEMENTS
// ============================================
console.log("Javascript connected")
const editProfile = document.getElementById("editProfile");
const changeEmail = document.getElementById("changeEmail");
const uploadPicture = document.getElementById("uploadPicture");

const changePassword = document.getElementById("changePassword");
const manageSessions = document.getElementById("manageSessions");

const viewAccount = document.getElementById("viewAccount");
const deleteAccount = document.getElementById("deleteAccount");

const themeSelect = document.getElementById("themeSelect");

const expenseNotifications = document.getElementById("expenseNotifications");
const incomeNotifications = document.getElementById("incomeNotifications");
const budgetNotifications = document.getElementById("budgetNotifications");


// ============================================
// 2. DEFAULT ACCOUNT INFORMATION
// ============================================

let account = JSON.parse(localStorage.getItem("pesaTrackAccount")) || {
    fullName: "Personal Account",
    email: "",
    profilePicture: ""
};


// Save account information

function saveAccount() {
    localStorage.setItem("pesaTrackAccount", JSON.stringify(account));
}


// ============================================
// 3. DISPLAY SUCCESS MESSAGES
// ============================================

function showMessage(message) {

    let notification = document.getElementById("settingsNotification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "settingsNotification";

        document.body.appendChild(notification);

        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            background: #11a825;
            color: white;
            padding: 14px 22px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
    }

    notification.textContent = message;
    notification.style.display = "block";

    clearTimeout(notification.timer);

    notification.timer = setTimeout(() => {
        notification.style.display = "none";
    }, 3000);
}


// ============================================
// 4. PROFILE SETTINGS
// ============================================

// Edit full name

editProfile.addEventListener("click", () => {
   alert("button is working")
    const newName = prompt(
        "Enter your full name:",
        account.fullName
    );

    if (newName === null) return;

    if (newName.trim() === "") {
        alert("Name cannot be empty.");
        return;
    }

    account.fullName = newName.trim();

    saveAccount();

    updateAccountDisplay();

    showMessage("Profile updated successfully!");
});


// Change email address

changeEmail.addEventListener("click", () => {

    const newEmail = prompt(
        "Enter your new email address:",
        account.email
    );

    if (newEmail === null) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(newEmail.trim())) {
        alert("Please enter a valid email address.");
        return;
    }

    account.email = newEmail.trim();

    saveAccount();

    showMessage("Email updated successfully!");
});


// Upload profile picture

uploadPicture.addEventListener("click", () => {

    const fileInput = document.createElement("input");

    fileInput.type = "file";
    fileInput.accept = "image/*";

    fileInput.addEventListener("change", () => {

        const file = fileInput.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Please select an image smaller than 2MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {

            account.profilePicture = reader.result;

            saveAccount();

            updateAccountDisplay();

            showMessage("Profile picture updated!");
        };

        reader.readAsDataURL(file);

    });

    fileInput.click();
});


// Display account information

function updateAccountDisplay() {

    const accountName = document.querySelector(".user-account span");

    if (accountName) {
        accountName.textContent = account.fullName;
    }

    const existingImage = document.getElementById("accountPicture");

    if (existingImage && account.profilePicture) {
        existingImage.src = account.profilePicture;
    }

}


// ============================================
// 5. SECURITY SETTINGS
// ============================================

// Change password

changePassword.addEventListener("click", () => {

    alert(
        "Password changes require a secure backend authentication system. " +
        "This feature will be connected when PesaTrack has a backend."
    );

});


// Manage sessions

manageSessions.addEventListener("click", () => {

    alert(
        "Current session: This browser.\n\n" +
        "Managing and terminating sessions across devices " +
        "will be implemented using the backend."
    );

});


// ============================================
// 6. APPEARANCE SETTINGS
// ============================================

// Apply selected theme

function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("pesaTrackTheme", theme);

    if (themeSelect) {
        themeSelect.value = theme;
    }
}


// Restore saved theme

const savedTheme = localStorage.getItem("pesaTrackTheme") || "light";

applyTheme(savedTheme);


// Listen for theme changes

themeSelect.addEventListener("change", () => {

    applyTheme(themeSelect.value);

    showMessage("Appearance settings updated!");

});


// ============================================
// 7. NOTIFICATION SETTINGS
// ============================================

const notificationSettings = {

    expense: expenseNotifications,
    income: incomeNotifications,
    budget: budgetNotifications

};


// Restore saved notification preferences

function loadNotifications() {

    Object.entries(notificationSettings).forEach(([name, checkbox]) => {

        if (!checkbox) return;

        const savedValue = localStorage.getItem(
            `pesaTrack_${name}Notifications`
        );

        checkbox.checked = savedValue === null
            ? true
            : savedValue === "true";

    });

}


// Save notification preferences

Object.entries(notificationSettings).forEach(([name, checkbox]) => {

    if (!checkbox) return;

    checkbox.addEventListener("change", () => {

        localStorage.setItem(
            `pesaTrack_${name}Notifications`,
            checkbox.checked
        );

        showMessage(`${name} notification preference updated!`);

    });

});

loadNotifications();


// ============================================
// 8. ACCOUNT MANAGEMENT
// ============================================

// View account information

viewAccount.addEventListener("click", () => {

    alert(
        "ACCOUNT INFORMATION\n\n" +
        "Full Name: " + account.fullName + "\n" +
        "Email: " + (account.email || "Not provided") + "\n" +
        "Account Type: Personal Account"
    );

});


// Delete account (frontend demonstration only)

deleteAccount.addEventListener("click", () => {

    const confirmation = confirm(
        "Are you sure you want to delete your PesaTrack account?\n\n" +
        "This action will remove the locally saved account profile and settings."
    );

    if (!confirmation) return;

    // Remove only the settings/profile keys managed here

    const keysToRemove = [
        "pesaTrackAccount",
        "pesaTrackTheme",
        "pesaTrack_expenseNotifications",
        "pesaTrack_incomeNotifications",
        "pesaTrack_budgetNotifications"
    ];

    keysToRemove.forEach(key => {
        localStorage.removeItem(key);
    });

    alert(
        "Local account information has been cleared.\n\n" +
        "This is a frontend demonstration, not permanent account deletion."
    );

    window.location.href = "login.html";

});


// ============================================
// 9. INITIALIZE SETTINGS
// ============================================

updateAccountDisplay();

console.log("PesaTrack Settings initialized successfully!");
