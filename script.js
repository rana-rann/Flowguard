// ================= MOTOR TIMER =================
function startTimer() {
    let minutes = document.getElementById("minutes").value;

    if (!minutes || minutes <= 0) {
        alert("Enter valid time!");
        return;
    }

    let startTime = new Date();
    let endTime = new Date(startTime.getTime() + minutes * 60000);

    document.getElementById("status").innerText = "Status: Motor Running";

    setTimeout(() => {
        alert("Turn OFF Motor!");

        saveHistory(startTime, endTime);

        document.getElementById("status").innerText = "Status: Completed";

    }, minutes * 60000);
}


// ================= SAVE HISTORY =================
function saveHistory(start, end) {
    let history = JSON.parse(localStorage.getItem("history")) || [];

    let record = {
        date: start.toLocaleDateString(),
        start: start.toLocaleTimeString(),
        end: end.toLocaleTimeString()
    };

    if (record.date && record.start && record.end) {
        history.push(record);
        localStorage.setItem("history", JSON.stringify(history));
    }
}


// ================= LOAD HISTORY =================
window.onload = function () {
    let history = JSON.parse(localStorage.getItem("history")) || [];
    let list = document.getElementById("historyList");

    if (list) {
        list.innerHTML = "";

        history.forEach(item => {
            if (item.date && item.start && item.end) {
                let div = document.createElement("div");
                div.innerHTML = `
                    <p>${item.date} | Start: ${item.start} | End: ${item.end}</p>
                `;
                list.appendChild(div);
            }
        });
    }
};


// ================= CONTACT FORM =================
function sendMessage() {
    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;

    if (!name || !message) {
        alert("Please fill all fields");
        return;
    }

    fetch("http://localhost:3000/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, message })
    })
    .then(res => res.text())
    .then(data => {
        alert(data);
        document.getElementById("name").value = "";
        document.getElementById("message").value = "";
    })
    .catch(() => alert("Error sending message"));
}