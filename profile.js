const preview =
document.getElementById(
"preview"
);

const profileImage =
document.getElementById(
"profileImage"
);

/* Load Saved Data */

window.onload = () => {

const profile =
JSON.parse(
localStorage.getItem(
"profile"
)
);

const image =
localStorage.getItem(
"profileImage"
);

if(image){

preview.src = image;

}

if(profile){

document.getElementById(
"name"
).value = profile.name || "";

document.getElementById(
"age"
).value = profile.age || "";

document.getElementById(
"bloodGroup"
).value =
profile.bloodGroup || "";

document.getElementById(
"allergies"
).value =
profile.allergies || "";

document.getElementById(
"emergencyContact"
).value =
profile.emergencyContact || "";

document.getElementById(
"medicalHistory"
).value =
profile.medicalHistory || "";

displayProfile();

}

};

/* Image Upload */

profileImage.addEventListener(
"change",
function(){

const file =
this.files[0];

if(!file) return;

const reader =
new FileReader();

reader.onload =
function(e){

preview.src =
e.target.result;

localStorage.setItem(
"profileImage",
e.target.result
);

};

reader.readAsDataURL(
file
);

}
);

/* Save Profile */

function saveProfile(){

const profile = {

name:
document.getElementById(
"name"
).value,

age:
document.getElementById(
"age"
).value,

bloodGroup:
document.getElementById(
"bloodGroup"
).value,

allergies:
document.getElementById(
"allergies"
).value,

emergencyContact:
document.getElementById(
"emergencyContact"
).value,

medicalHistory:
document.getElementById(
"medicalHistory"
).value

};

localStorage.setItem(
"profile",
JSON.stringify(profile)
);

alert(
"Profile Saved Successfully"
);

displayProfile();

}

/* Display Profile */

function displayProfile(){

const profile =
JSON.parse(
localStorage.getItem(
"profile"
)
);

if(!profile) return;

document.getElementById(
"displayData"
).innerHTML =

`
<p><b>Name:</b> ${profile.name}</p>

<p><b>Age:</b> ${profile.age}</p>

<p><b>Blood Group:</b> ${profile.bloodGroup}</p>

<p><b>Allergies:</b> ${profile.allergies}</p>

<p><b>Emergency Contact:</b> ${profile.emergencyContact}</p>

<p><b>Medical History:</b> ${profile.medicalHistory}</p>
`;

}