async function registerUser() {

    // Get values from input fields
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validation
    if (fullname === "" || email === "" || password === "") {
        alert("Please fill all the fields.");
        return;
    }

    try {

        const response = await fetch("http://localhost:5000/api/users/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                fullname: fullname,
                email: email,
                password: password
            })

        });

        const data = await response.json();

        if (data.success) {

            alert(data.message);

            // Clear form
            document.getElementById("fullname").value = "";
            document.getElementById("email").value = "";
            document.getElementById("password").value = "";

            // Redirect to login page after 2 seconds
            setTimeout(() => {
                window.location.href = "index.html";
            }, 2000);

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);

        alert("Unable to connect to backend.");

    }

}