// Get elements
const form = document.getElementById("appointmentForm");
const appointmentList = document.getElementById("appointmentList");

// Load appointments from localStorage
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
renderAppointments();

// Handle form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const reason = document.getElementById("reason").value;

  const appointment = { name, date, time, reason, id: Date.now() };
  appointments.push(appointment);
  localStorage.setItem("appointments", JSON.stringify(appointments));
  renderAppointments();
  form.reset();
});

// Render appointments
function renderAppointments() {
  appointmentList.innerHTML = "";
  appointments.forEach((appt) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${appt.name} - ${appt.date} ${appt.time} - ${appt.reason}</span>
      <button class="delete-btn" onclick="deleteAppointment(${appt.id})">Delete</button>
    `;
    appointmentList.appendChild(li);
  });
}

// Delete appointment
function deleteAppointment(id) {
  appointments = appointments.filter((appt) => appt.id !== id);
  localStorage.setItem("appointments", JSON.stringify(appointments));
  renderAppointments();
}

