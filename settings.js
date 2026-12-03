// ========================================
// EDIT PROFILE MODAL FUNCTIONALITY
// ========================================


// SELECT HTML ELEMENTS

const editProfile = document.getElementById("editProfile");

const profileModal = document.getElementById("profileModal");

const closeProfile = document.getElementById("closeProfile");

const cancelProfile = document.getElementById("cancelProfile");

const profileForm = document.getElementById("profileForm");

const fullNameInput = document.getElementById("fullNameInput");

const saveProfile = document.getElementById("saveProfile");


// OPEN PROFILE MODAL

if (editProfile && profileModal) {

    editProfile.addEventListener("click", () => {

        // Retrieve previously saved name

        const savedName = localStorage.getItem("profileName");

        if (savedName) {
            fullNameInput.value = savedName;
        }

        // Display modal

        profileModal.classList.add("active");

    });

}


// CLOSE PROFILE MODAL

function closeProfileModal() {

    profileModal.classList.remove("active");

}


// CLOSE USING X BUTTON

if (closeProfile) {

    closeProfile.addEventListener("click", closeProfileModal);

}


// CLOSE USING CANCEL BUTTON

if (cancelProfile) {

    cancelProfile.addEventListener("click", closeProfileModal);

}


// CLOSE WHEN CLICKING OUTSIDE MODAL

if (profileModal) {

    profileModal.addEventListener("click", (event) => {

        if (event.target === profileModal) {

            closeProfileModal();

        }

    });

}


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && profileModal) {

        closeProfileModal();

    }

});


// SAVE UPDATED PROFILE INFORMATION

if (profileForm) {

    profileForm.addEventListener("submit", (event) => {

        // Prevent page refresh

        event.preventDefault();


        // Get updated full name

        const updatedName = fullNameInput.value.trim();


        // Validate input

        if (updatedName === "") {

            alert("Please enter your full name.");

            return;

        }


        // Save name in local storage

        localStorage.setItem("profileName", updatedName);


        // Display success message

        alert("Your profile name has been updated successfully!");


        // Close modal

        closeProfileModal();

    });

}
// ========================================
// CHANGE EMAIL MODAL FUNCTIONALITY
// ========================================


// SELECT HTML ELEMENTS

const changeEmail = document.getElementById("changeEmail");

const emailModal = document.getElementById("emailModal");

const closeEmail = document.getElementById("closeEmail");

const cancelEmail = document.getElementById("cancelEmail");

const emailForm = document.getElementById("emailForm");

const emailInput = document.getElementById("emailInput");


// OPEN EMAIL MODAL

if (changeEmail && emailModal) {

    changeEmail.addEventListener("click", () => {

        // Retrieve previously saved email

        const savedEmail = localStorage.getItem("profileEmail");

        if (savedEmail) {
            emailInput.value = savedEmail;
        }

        // Display modal

        emailModal.classList.add("active");

    });

}


// CLOSE EMAIL MODAL

function closeEmailModal() {

    emailModal.classList.remove("active");

}


// CLOSE USING X BUTTON

if (closeEmail) {

    closeEmail.addEventListener("click", closeEmailModal);

}


// CLOSE USING CANCEL BUTTON

if (cancelEmail) {

    cancelEmail.addEventListener("click", closeEmailModal);

}


// CLOSE WHEN CLICKING OUTSIDE MODAL

if (emailModal) {

    emailModal.addEventListener("click", (event) => {

        if (event.target === emailModal) {

            closeEmailModal();

        }

    });

}


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && emailModal) {

        closeEmailModal();

    }

});


// SAVE UPDATED EMAIL

if (emailForm) {

    emailForm.addEventListener("submit", (event) => {

        // Prevent page refresh

        event.preventDefault();


        // Retrieve new email

        const updatedEmail = emailInput.value.trim();


        // Validate email

        if (updatedEmail === "") {

            alert("Please enter your email address.");

            return;

        }


        // Save email in local storage

        localStorage.setItem("profileEmail", updatedEmail);


        // Display success message

        alert("Your email address has been updated successfully!");


        // Close modal

        closeEmailModal();

    });

}
// SELECT ELEMENTS

const uploadPicture = document.getElementById("uploadPicture");
const profilePictureInput = document.getElementById("profilePictureInput");


// OPEN FILE EXPLORER

if (uploadPicture && profilePictureInput) {
    uploadPicture.addEventListener("click", () => {
        profilePictureInput.click();
    });
}


// HANDLE SELECTED IMAGE

if (profilePictureInput) {

    profilePictureInput.addEventListener("change", (event) => {

        const selectedFile = event.target.files[0];

        if (!selectedFile) return;


        // CHECK FILE TYPE

        if (!selectedFile.type.startsWith("image/")) {
            alert("Please select a valid image.");
            profilePictureInput.value = "";
            return;
        }


        // CHECK FILE SIZE

        if (selectedFile.size > 5 * 1024 * 1024) {
            alert("Please select an image smaller than 5MB.");
            profilePictureInput.value = "";
            return;
        }


        // READ IMAGE

        const reader = new FileReader();

        reader.onload = function () {

            try {

                // SAVE IMAGE

                localStorage.setItem("profilePicture", reader.result);


                // UPDATE NAVBAR IMAGE

                const navbarProfilePicture =
                    document.getElementById("navbarProfilePicture");

                if (navbarProfilePicture) {
                    navbarProfilePicture.src = reader.result;
                }

                alert("Profile picture uploaded successfully!");

            } catch (error) {

                alert("Unable to save this image. Please try a smaller image.");

            }

        };

        reader.readAsDataURL(selectedFile);

    });

}


// RESTORE SAVED PROFILE PICTURE

const savedPicture = localStorage.getItem("profilePicture");

const navbarProfilePicture =
    document.getElementById("navbarProfilePicture");

if (savedPicture && navbarProfilePicture) {
    navbarProfilePicture.src = savedPicture;
}
// ======================================
// CHANGE PASSWORD FUNCTIONALITY
// ======================================


// 1. SELECT HTML ELEMENTS

const changePasswordBtn = document.getElementById("changePassword");

const passwordModal = document.getElementById("passwordModal");

const closePasswordBtn = document.getElementById("closePassword");

const cancelPasswordBtn = document.getElementById("cancelPassword");

const passwordForm = document.getElementById("passwordForm");

const currentPassword = document.getElementById("currentPassword");

const newPassword = document.getElementById("newPassword");

const confirmPassword = document.getElementById("confirmPassword");


// 2. OPEN PASSWORD MODAL

if (changePasswordBtn && passwordModal) {

    changePasswordBtn.addEventListener("click", function () {

        passwordModal.classList.add("active");

    });

}


// 3. CLOSE PASSWORD MODAL

function closePasswordModal() {

    if (passwordModal) {

        passwordModal.classList.remove("active");

    }

    if (passwordForm) {

        passwordForm.reset();

    }

}


// CLOSE USING X BUTTON

if (closePasswordBtn) {

    closePasswordBtn.addEventListener("click", closePasswordModal);

}


// CLOSE USING CANCEL BUTTON

if (cancelPasswordBtn) {

    cancelPasswordBtn.addEventListener("click", closePasswordModal);

}


// CLOSE WHEN CLICKING OUTSIDE THE MODAL

if (passwordModal) {

    passwordModal.addEventListener("click", function (event) {

        if (event.target === passwordModal) {

            closePasswordModal();

        }

    });

}


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closePasswordModal();

    }

});


// 4. HANDLE PASSWORD FORM SUBMISSION

if (passwordForm) {

    passwordForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // GET INPUT VALUES

        const currentValue = currentPassword.value;

        const newValue = newPassword.value;

        const confirmValue = confirmPassword.value;


        // CHECK EMPTY FIELDS

        if (!currentValue || !newValue || !confirmValue) {

            alert("Please fill in all password fields.");

            return;

        }


        // CHECK PASSWORD LENGTH

        if (newValue.length < 8) {

            alert("Your new password must contain at least 8 characters.");

            return;

        }


        // CHECK PASSWORD MATCH

        if (newValue !== confirmValue) {

            alert("Your new passwords do not match.");

            return;

        }


        // CHECK IF PASSWORD IS THE SAME

        if (currentValue === newValue) {

            alert("Your new password must be different from your current password.");

            return;

        }


        // DISPLAY SUCCESS MESSAGE

        alert("Password validation successful! Connect to backend authentication to complete the password change.");


        // CLOSE MODAL

        closePasswordModal();

    });

}
// ======================================
// ACCOUNT SESSIONS FUNCTIONALITY
// ======================================


// SELECT HTML ELEMENTS

const manageSessions = document.getElementById("manageSessions");

const sessionsModal = document.getElementById("sessionsModal");

const closeSessions = document.getElementById("closeSessions");

const logoutButtons = document.querySelectorAll(".logoutSession");

const logoutAllSessions = document.getElementById("logoutAllSessions");


// OPEN SESSIONS MODAL

if (manageSessions && sessionsModal) {

    manageSessions.addEventListener("click", function () {

        sessionsModal.classList.add("active");

    });

}


// CLOSE SESSIONS MODAL

function closeSessionsModal() {

    if (sessionsModal) {

        sessionsModal.classList.remove("active");

    }

}


// CLOSE BUTTON

if (closeSessions) {

    closeSessions.addEventListener("click", closeSessionsModal);

}


// CLICK OUTSIDE MODAL

if (sessionsModal) {

    sessionsModal.addEventListener("click", function (event) {

        if (event.target === sessionsModal) {

            closeSessionsModal();

        }

    });

}


// ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeSessionsModal();

    }

});


// LOG OUT INDIVIDUAL SESSION (DEMO ONLY)

logoutButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const confirmLogout = confirm(
            "Are you sure you want to log out this device?"
        );

        if (confirmLogout) {

            const sessionItem = button.closest(".session-item");

            if (sessionItem) {

                sessionItem.remove();

            }

            alert("Demo session removed successfully.");

        }

    });

});


// LOG OUT ALL OTHER SESSIONS (DEMO ONLY)

if (logoutAllSessions) {

    logoutAllSessions.addEventListener("click", function () {

        const confirmLogout = confirm(
            "Are you sure you want to log out all other devices?"
        );

        if (confirmLogout) {

            document.querySelectorAll(".logoutSession").forEach(function (button) {

                const sessionItem = button.closest(".session-item");

                if (sessionItem) {

                    sessionItem.remove();

                }

            });

            alert("All other demonstration sessions have been removed.");

        }

    });

}
// =====================================
// SETTINGS SIDEBAR NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");
const menuIcon = menuToggle.querySelector("i");


// =====================================
// OPEN AND CLOSE MENU
// =====================================

menuToggle.addEventListener("click", function () {

    sidebar.classList.toggle("open");

    const isOpen = sidebar.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);

});


// =====================================
// AUTOMATIC ACTIVE LINK
// =====================================

const sidebarLinks = document.querySelectorAll(".sidebar-link");

const currentPage = window.location.pathname
    .split("/")
    .pop() || "settings.html";

sidebarLinks.forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {

        link.classList.add("active");

    } else {

        link.classList.remove("active");

    }

});


// =====================================
// CLOSE MENU AFTER CLICKING A LINK
// =====================================

sidebarLinks.forEach(link => {

    link.addEventListener("click", function () {

        sidebar.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

    });

});
