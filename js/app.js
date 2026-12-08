
/* =====================================
   BRANCHLAB - JAVASCRIPT FUNCTIONALITY
===================================== */


/* 1. TOPIC INFORMATION */

const topicInfo = {

    "Git Initialization":
        "Learn how to create a new Git repository using the git init command.",

    "Git Add & Commit":
        "Learn how to stage your files using git add and save changes using git commit.",

    "Branch Management":
        "Learn how to create, switch, rename and manage Git branches.",

    "Branch Merging":
        "Learn how to combine changes from different branches using git merge.",

    "Conflict Resolution":
        "Learn how to identify and resolve merge conflicts in Git.",

    "GitHub Push & Pull":
        "Learn how to connect your local repository to GitHub and exchange code using push and pull."
};


/* 2. TOPIC CARD INTERACTION */

const topicCards = document.querySelectorAll(".topic-card");

const topicDetails = document.getElementById("topicDetails");

topicCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const selectedTopic = card.dataset.topic;

        topicDetails.innerHTML = `
            <h2>${selectedTopic}</h2>
            <p>${topicInfo[selectedTopic]}</p>
        `;

        topicCards.forEach(function(item) {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

    });

});


/* 3. SIDEBAR NAVIGATION */

const menuLinks = document.querySelectorAll(".sidebar nav a");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* 4. LEARNING PROGRESS */

const completeButton = document.getElementById("completeButton");

const progressFill = document.getElementById("progressFill");

const progressText = document.getElementById("progressText");

completeButton.addEventListener("click", function() {

    progressFill.style.width = "100%";

    progressText.textContent = "100% Completed";

    completeButton.textContent = "Learning Completed!";

    completeButton.disabled = true;

});
