async function simulateFuture() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let college = document.getElementById("college").value;
    let cgpa = Number(document.getElementById("cgpa").value);
    let skills = document.getElementById("skills").value.toLowerCase().split(",");
    let projects = Number(document.getElementById("projects").value);
    let internships = Number(document.getElementById("internships").value);
    let hours = Number(document.getElementById("hours").value);
    let certifications = Number(document.getElementById("certifications").value);
    let domain = document.getElementById("domain").value;

    // Validation
    if (
        name === "" ||
        age === "" ||
        college === "" ||
        cgpa === 0 ||
        skills.length === 0
    ) {
        alert("Please fill all the required fields.");
        return;
    }

    // AI Score
    let score =
        (cgpa * 10) +
        (skills.length * 10) +
        (projects * 10) +
        (internships * 15) +
        (certifications * 10) +
        (hours * 5);

    let career = "";
    let salary = "";
    let roadmap = "";

    switch (domain) {

        case "Software Development":
            career = "Software Engineer";
            salary = "₹6 - ₹12 LPA";
            roadmap = "Java → Spring Boot → React → Docker → AWS";
            break;

        case "Artificial Intelligence":
            career = "AI Engineer";
            salary = "₹10 - ₹20 LPA";
            roadmap = "Python → ML → DL → NLP → GenAI";
            break;

        case "Data Science":
            career = "Data Scientist";
            salary = "₹8 - ₹18 LPA";
            roadmap = "Python → SQL → Statistics → Machine Learning";
            break;

        case "Cyber Security":
            career = "Cyber Security Analyst";
            salary = "₹7 - ₹15 LPA";
            roadmap = "Networking → Linux → Ethical Hacking";
            break;

        case "Cloud Computing":
            career = "Cloud Engineer";
            salary = "₹8 - ₹18 LPA";
            roadmap = "AWS → Azure → Docker → Kubernetes";
            break;

        case "Business":
            career = "Business Analyst";
            salary = "₹6 - ₹14 LPA";
            roadmap = "Excel → SQL → Power BI";
            break;

        case "Finance":
            career = "Financial Analyst";
            salary = "₹6 - ₹15 LPA";
            roadmap = "Accounting → Excel → Financial Modelling";
            break;

        case "Teaching":
            career = "Professor";
            salary = "₹5 - ₹10 LPA";
            roadmap = "Higher Studies → Research";
            break;

        case "Medical":
            career = "Medical Researcher";
            salary = "₹8 - ₹20 LPA";
            roadmap = "Clinical Research → Publications";
            break;

        default:
            career = "Government Officer";
            salary = "Government Pay Scale";
            roadmap = "Competitive Exam Preparation";
    }

    let readiness = Math.min(score, 100);

    let placement;

    if (readiness >= 90)
        placement = "95%";
    else if (readiness >= 75)
        placement = "85%";
    else if (readiness >= 60)
        placement = "70%";
    else
        placement = "50%";

    // Display AI Report
    document.getElementById("output").style.display = "block";

    document.getElementById("output").innerHTML = `

    <h2>🤖 FutureMe AI Report</h2>

    <hr>

    <h3>Hello, ${name}</h3>

    <p><b>College:</b> ${college}</p>

    <p><b>Selected Domain:</b> ${domain}</p>

    <p><b>Career Score:</b> ${score}</p>

    <p><b>AI Readiness:</b> ${readiness}%</p>

    <progress value="${readiness}" max="100" style="width:100%;height:25px;"></progress>

    <br><br>

    <h3>🎯 Recommended Career</h3>
    <p>${career}</p>

    <h3>💰 Expected Salary</h3>
    <p>${salary}</p>

    <h3>📈 Placement Probability</h3>
    <p>${placement}</p>

    <h3>🛣 Learning Roadmap</h3>
    <p>${roadmap}</p>

    <h3>🚀 AI Recommendation</h3>
    <p>
    Improve your projects, gain certifications,
    participate in internships, and strengthen your core skills.
    </p>
    `;

    // Save to Database
    try {

        const response = await fetch("http://localhost:5000/analyze", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: name,
                age: age,
                college: college,
                cgpa: cgpa,
                skills: skills.join(","),
                projects: projects,
                internships: internships,
                hours: hours,
                certifications: certifications,
                domain: domain,
                career: career,
                salary: salary,
                placement: placement,
                score: score

            })

        });

        const data = await response.json();

        alert(data.message);

    }

    catch (error) {

        console.log(error);

        alert("Unable to connect to backend.");

    }

}