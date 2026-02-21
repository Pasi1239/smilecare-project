// Wait until page loads
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form");
    const message = document.getElementById("msg");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const service = document.getElementById("service").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        try {
            const response = await fetch("http://localhost:5000/book", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    service,
                    date,
                    time
                })
            });

            const result = await response.text();

            message.innerText = result;
            form.reset(); // clear form after submit

        } catch (error) {
            message.innerText = "Error booking appointment!";
            console.error(error);
        }
    });

});