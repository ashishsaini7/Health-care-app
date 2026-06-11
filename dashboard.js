/* Dark Mode */

document
.getElementById("darkBtn")
.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"dark"
);

}
);

/* Dashboard Data */

let waterCount =
localStorage.getItem(
"waterCount"
) || 0;

document.getElementById(
"waterCount"
).innerText = waterCount;

/* Water Tracker */

function addWater(){

waterCount++;

localStorage.setItem(
"waterCount",
waterCount
);

document.getElementById(
"waterCount"
).innerText = waterCount;

updateHealthScore();

}

/* BMI Calculator */

function calculateBMI(){

const height =
document.getElementById(
"height"
).value;

const weight =
document.getElementById(
"weight"
).value;

if(!height || !weight){

alert(
"Enter height and weight"
);

return;
}

const bmi =
weight /
((height/100)*(height/100));

let status = "";

if(bmi < 18.5){

status = "Underweight";

}
else if(bmi < 25){

status = "Normal";

}
else if(bmi < 30){

status = "Overweight";

}
else{

status = "Obese";

}

document.getElementById(
"bmiResult"
).innerHTML =

`BMI:
${bmi.toFixed(1)}

(${status})`;

}

/* Medicine Reminder */

let medicines =
JSON.parse(
localStorage.getItem(
"medicines"
)
) || [];

function renderMedicines(){

const list =
document.getElementById(
"medicineList"
);

list.innerHTML = "";

medicines.forEach(
medicine=>{

list.innerHTML +=

`<li>
💊 ${medicine}
</li>`;

}
);

document.getElementById(
"medicineCount"
).innerText =
medicines.length;

}

function addMedicine(){

const medicine =
document.getElementById(
"medicineName"
).value;

if(medicine==="") return;

medicines.push(
medicine
);

localStorage.setItem(
"medicines",
JSON.stringify(
medicines
)
);

renderMedicines();

document.getElementById(
"medicineName"
).value="";

updateHealthScore();

}

/* Health Score */

function updateHealthScore(){

let score = 100;

if(waterCount < 5){

score -= 20;

}

if(medicines.length === 0){

score -= 10;

}

document.getElementById(
"healthScore"
).innerText =
score;

}

renderMedicines();

updateHealthScore();

/* Appointment Counter */

const appointments =
JSON.parse(
localStorage.getItem(
"appointments"
)
) || [];

document.getElementById(
"appointmentCount"
).innerText =
appointments.length;