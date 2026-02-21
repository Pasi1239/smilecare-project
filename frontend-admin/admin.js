async function loadAppointments() {
    try {
        const res = await fetch("http://localhost:5000/all");
        const data = await res.json();

        const table = document.getElementById("tableBody");
        table.innerHTML = "";

        data.forEach(app => {
            table.innerHTML += `
                <tr>
                    <td>${app.name}</td>
                    <td>${app.email}</td>
                    <td>${app.service}</td>
                    <td>${app.date}</td>
                    <td>${app.time}</td>
                    <td>
                        <button onclick="deleteAppointment('${app._id}')">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Error loading appointments:", error);
    }
}

async function deleteAppointment(id) {
    await fetch(`http://localhost:5000/delete/${id}`, {
        method: "DELETE"
    });

    loadAppointments();
}

// Load data when page opens
loadAppointments();

// Auto refresh every 3 seconds
setInterval(loadAppointments, 3000);