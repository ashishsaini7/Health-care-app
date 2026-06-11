const selectedDoctor =
localStorage.getItem(
"selectedDoctor"
);

if(selectedDoctor){

document.getElementById(
"doctorName"
).value = selectedDoctor;

}

/* Load Appointments */

let appointments =
JSON.parse(
localStorage.getItem(
"appointments"
)
) || [];

renderAppointments();

/* Book Appointment */

function bookAppointment(){

const doctor =
document.getElementById(
"doctorName"
).value;

const date =
document.getElementById(
"appointmentDate"
).value;

const time =
document.getElementById(
"appointmentTime"
).value;

if(
doctor === "" ||
date === "" ||
time === ""
){

alert(
"Please fill all details"
);

return;
}

const appointment = {

doctor,
date,
time

};

appointments.push(
appointment
);

localStorage.setItem(
"appointments",
JSON.stringify(
appointments
)
);

alert(
"Appointment Booked Successfully!"
);

renderAppointments();

}

/* Display Appointments */

function renderAppointments(){

const container =
document.getElementById(
"appointmentList"
);

container.innerHTML = "";

appointments.forEach(
(app,index)=>{

container.innerHTML += `

<div class="appointment-card">

<h3>
👨‍⚕️ ${app.doctor}
</h3>

<p>
📅 ${app.date}
</p>

<p>
⏰ ${app.time}
</p>

<button
class="cancel-btn"
onclick="cancelAppointment(${index})">

Cancel Appointment

</button>

</div>

`;

}
);

}

/* Cancel Appointment */

function cancelAppointment(index){

if(
confirm(
"Cancel this appointment?"
)
){

appointments.splice(
index,
1
);

localStorage.setItem(
"appointments",
JSON.stringify(
appointments
)
);

renderAppointments();

}

}

/* Browser Notification */

if(
"Notification" in window
){

Notification.requestPermission();

}