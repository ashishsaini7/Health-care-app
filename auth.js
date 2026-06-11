/* Register */

function registerUser(){

const name =
document.getElementById(
"registerName"
).value;

const email =
document.getElementById(
"registerEmail"
).value;

const password =
document.getElementById(
"registerPassword"
).value;

if(
name === "" ||
email === "" ||
password === ""
){

alert(
"Please fill all fields"
);

return;
}

const user = {

name,
email,
password

};

localStorage.setItem(
"user",
JSON.stringify(user)
);

alert(
"Registration Successful!"
);

window.location.href =
"login.html";

}

/* Login */

function loginUser(){

const email =
document.getElementById(
"loginEmail"
).value;

const password =
document.getElementById(
"loginPassword"
).value;

const savedUser =
JSON.parse(
localStorage.getItem(
"user"
)
);

if(!savedUser){

alert(
"No account found"
);

return;
}

if(
savedUser.email === email &&
savedUser.password === password
){

localStorage.setItem(
"isLoggedIn",
"true"
);

alert(
"Login Successful"
);

window.location.href =
"dashboard.html";

}
else{

alert(
"Invalid Email or Password"
);

}

}

/* Logout */

function logoutUser(){

localStorage.removeItem(
"isLoggedIn"
);

window.location.href =
"login.html";

}