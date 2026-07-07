async function loginUser() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        alert("Please enter email and password.");
        return;
    }

    try {

        const response = await fetch("http://localhost:5000/api/users/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (data.success) {

            alert(data.message);

            // Redirect to dashboard (for now index.html)
            window.location.href = "index.html";

        } else {

            alert(data.message);

        }

    }

    catch (error) {

        console.log(error);

        alert("Unable to connect to backend.");

    }

}