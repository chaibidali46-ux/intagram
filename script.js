console.log("Instagram JS LOADED");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const button = document.getElementById("loginButton");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document
        .getElementById("username")
        .value.trim();

    const password = document
        .getElementById("password")
        .value;

    button.disabled = true;
    button.textContent = "Please wait...";
    message.textContent = "";

    try {
        const response = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();

        message.textContent = data.message;

        if (data.success) {
            loginForm.reset();
        }

    } catch (error) {
        console.error("LOGIN ERROR:", error);
        message.textContent = "Server connection failed.";
    } finally {
        button.disabled = false;
        button.textContent = "Log in";
    }
});
