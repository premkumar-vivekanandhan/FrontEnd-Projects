let form = document.querySelector("form")
form.addEventListener("submit" ,function(event){
    event.preventDefault();


let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;



let savedname = localStorage.getItem("name");
let savedemail = localStorage.getItem("email");
let savedpassword = localStorage.getItem("password");

if(name===savedname && email===savedemail && password===savedpassword){
     alert("login successfully");

     window.location.href="welcomePage.html";
}
else{
    alert("cannot find your data please register first");
}
});
