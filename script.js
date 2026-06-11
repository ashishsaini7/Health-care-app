function analyzeSymptoms() {

    const symptoms = document
        .getElementById("symptoms")
        .value
        .toLowerCase();

    let issue = "";
    let specialist = "";
    let doctors = [];

    if (
        symptoms.includes("cough") ||
        symptoms.includes("fever") ||
        symptoms.includes("cold")
    ) {

        issue = "Possible Viral Infection";
        specialist = "General Physician";

        doctors = [
            {
                name: "Dr. Rajesh Sharma",
                exp: "10 Years",
                phone: "+91 9876543210"
            },
            {
                name: "Dr. Neha Verma",
                exp: "8 Years",
                phone: "+91 9876543222"
            }
        ];

    } else if (
        symptoms.includes("skin") ||
        symptoms.includes("rash") ||
        symptoms.includes("allergy")
    ) {

        issue = "Possible Skin Condition";
        specialist = "Dermatologist";

        doctors = [
            {
                name: "Dr. Priya Singh",
                exp: "12 Years",
                phone: "+91 9876543233"
            },
            {
                name: "Dr. Aman Gupta",
                exp: "9 Years",
                phone: "+91 9876543244"
            }
        ];

    } else if (
        symptoms.includes("chest pain") ||
        symptoms.includes("heart")
    ) {

        issue = "Possible Cardiac Issue";
        specialist = "Cardiologist";

        doctors = [
            {
                name: "Dr. Vikram Kapoor",
                exp: "15 Years",
                phone: "+91 9876543255"
            },
            {
                name: "Dr. Meera Jain",
                exp: "11 Years",
                phone: "+91 9876543266"
            }
        ];

    } else {

        issue = "Unable to determine accurately.";
        specialist = "General Physician";

        doctors = [
            {
                name: "Dr. General Consultation",
                exp: "7 Years",
                phone: "+91 9876543277"
            }
        ];
    }

    document.getElementById("issue").innerText = issue;
    document.getElementById("specialist").innerText = specialist;

    const doctorList = document.getElementById("doctorList");
    doctorList.innerHTML = "";

    doctors.forEach(doc => {

        doctorList.innerHTML += `
        <div class="doctor-card">
            <h3>${doc.name}</h3>
            <p><strong>Specialist:</strong> ${specialist}</p>
            <p><strong>Experience:</strong> ${doc.exp}</p>
            <p class="contact">📞 ${doc.phone}</p>
        </div>
        `;
    });

    document.getElementById("result")
        .classList
        .remove("hidden");
}