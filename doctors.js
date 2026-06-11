if(
localStorage.getItem(
"isLoggedIn"
) !== "true"
){

window.location.href =
"login.html";

}
let doctorsData = [];

async function loadDoctors(){

try{

const response =
await fetch("data/doctors.json");

doctorsData =
await response.json();

displayDoctors(doctorsData);

}
catch(error){

console.error(error);

}



function displayDoctors(doctors){

const container =
document.getElementById(
"doctorsContainer"
);

container.innerHTML = "";

doctors.forEach(doc=>{

container.innerHTML += `

<div class="doctor-card">

<img
src="assets/doctor-placeholder.jpg"
alt="doctor">

<h3>${doc.name}</h3>

<p>
<b>Speciality:</b>
${doc.speciality}
</p>

<p>
<b>Experience:</b>
${doc.experience}
</p>

<p>
⭐ ${doc.rating}
</p>

<p>
🏥 ${doc.hospital}
</p>

<p>
📞 ${doc.phone}
</p>

<div class="btn-group">

<a href="tel:${doc.phone}">
<button>
Call
</button>
</a>

<a
href="https://wa.me/91${doc.phone}"
target="_blank">

<button>
WhatsApp
</button>

</a>

</div>

<br>

<button
onclick="bookDoctor('${doc.name}')">

📅 Book Appointment

</button>

</div>

`;

});

}

function bookDoctor(name){

localStorage.setItem(
"selectedDoctor",
name
);

window.location.href =
"appointments.html";

};

alert(
"Appointment selected with " +
name
);

window.location.href =
"appointments.html";

}

document
.getElementById("searchInput")
.addEventListener(
"input",
filterDoctors
);

document
.getElementById(
"specialityFilter"
)
.addEventListener(
"change",
filterDoctors
);

function filterDoctors(){

const search =
document
.getElementById(
"searchInput"
)
.value
.toLowerCase();

const speciality =
document
.getElementById(
"specialityFilter"
)
.value;

const filtered =
doctorsData.filter(doc=>{

const matchName =
doc.name
.toLowerCase()
.includes(search);

const matchSpeciality =
speciality === "" ||
doc.speciality === speciality;

return matchName &&
matchSpeciality;

});

displayDoctors(filtered);

}

loadDoctors();