const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const selectedActivities = document.querySelectorAll(
        'input[name="activity"]:checked'
    );

    const message = document.getElementById("successMessage");

    if (selectedActivities.length === 0) {

        message.textContent = "Please select at least one activity.";
        message.style.color = "red";

        return;
    }

    message.textContent =
        "Thank you " + name +
        "! Your registration was successful.";

    message.style.color = "green";

    form.reset();

});