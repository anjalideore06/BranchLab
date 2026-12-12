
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
        "Learn how to identify conflict markers and resolve merge conflicts by selecting the required changes.",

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

        const target = link.getAttribute("href");

        if (target === "#") {
            event.preventDefault();
        }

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


/* 5. MERGE CONFLICT SIMULATOR */

const resolutionButtons = document.querySelectorAll(".resolve-btn");

const resolutionResult = document.getElementById("resolutionResult");

const finalCode = document.querySelector("#finalCode code");

const resetButton = document.getElementById("resetSimulator");


/* Sample branch code */

const mainCode = '<h1>Welcome to Main</h1>';

const featureCode = '<h1>Welcome to Feature</h1>';


/* Resolve conflict based on user selection */

function resolveConflict(choice) {

    let resolvedCode = "";
    let message = "";

    if (choice === "main") {

        resolvedCode = mainCode;

        message = "Conflict resolved! Main branch changes accepted.";

    }

    else if (choice === "feature") {

        resolvedCode = featureCode;

        message = "Conflict resolved! Feature branch changes accepted.";

    }

    else if (choice === "both") {

        resolvedCode = mainCode + "\n" + featureCode;

        message = "Conflict resolved! Both branch changes are kept.";

    }


    /* Display success message */

    resolutionResult.innerHTML = `
        <h3>Merge Conflict Resolved Successfully!</h3>
        <p>${message}</p>
    `;

    resolutionResult.classList.add("success");


    /* Display final code */

    finalCode.textContent = resolvedCode;

}


/* 6. RESOLUTION BUTTON EVENTS */

resolutionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedChoice = button.dataset.choice;

        resolveConflict(selectedChoice);

    });

});


/* 7. RESET SIMULATOR */

resetButton.addEventListener("click", function() {

    resolutionResult.innerHTML = `
        <h3>Waiting for Resolution</h3>
        <p>Select an option above to resolve the conflict.</p>
    `;

    resolutionResult.classList.remove("success");

    finalCode.textContent = "Your resolved code will appear here.";

});
