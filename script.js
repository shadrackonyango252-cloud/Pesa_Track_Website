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
