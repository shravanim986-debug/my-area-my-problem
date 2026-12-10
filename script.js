// Save complaints in browser
function getComplaints() {
    return JSON.parse(
        localStorage.getItem("complaints") || "[]"
    );
}

// Submit complaint
const reportForm = document.getElementById("reportForm");

if (reportForm) {
    reportForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let complaints = getComplaints();

        let complaint = {
            id: Date.now(),
            name: document.getElementById("name").value,
            area: document.getElementById("area").value,
            type: document.getElementById("type").value,
            description: document.getElementById("description").value,
            status: "Pending"
        };

        complaints.push(complaint);

        localStorage.setItem(
            "complaints",
            JSON.stringify(complaints)
        );

        document.getElementById("message").innerText =
            "Complaint submitted successfully! Your ID: " +
            complaint.id;

        reportForm.reset();
    });
}

// Track complaint
function trackComplaint() {

    let id = document.getElementById("complaintId").value.trim();

    let complaints = getComplaints();

    let found = complaints.find(c => String(c.id) === id);

    let result = document.getElementById("result");

    result.innerHTML = "";

    if (found) {
        let title = document.createElement("h3");
        title.textContent = "Complaint Found";

        let area = document.createElement("p");
        area.textContent = "Area: " + found.area;

        let type = document.createElement("p");
        type.textContent = "Problem: " + found.type;

        let status = document.createElement("p");
        status.textContent = "Status: " + found.status;

        result.append(title, area, type, status);

    } else {
        result.textContent = "Complaint not found!";
    }
}

// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        document.getElementById("contactMessage").innerText =
            "Thank you! Your feedback has been received.";

        contactForm.reset();
    });
}