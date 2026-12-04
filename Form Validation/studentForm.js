let form = document.getElementById("studentregister");
form.addEventListener ("submit" , function(event){
    event.preventDefault();
    let name  = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let course = document.getElementById("course").value;
    let dob = document.getElementById("dob").value;
    let photo = document.getElementById("photo").files[0];

if(name===""){
    // document.getElementById("message").innerHTML="name is required"
      alert("name is required");
}
else if(mobile===""){
    alert("mobile number is required");
}
else if(email===""){
    alert("email is required")
}
else if(password===""){
    alert("password is required");
}
else if(password.length<6){
    alert("password must contained maximum 6 characters");
}
else if(course===""){
    alert("course is required");
}
else if(dob===""){
    alert("date of birth id required");
}
else if(photo===""){
    alert("photo is required");
}
 else{
    localStorage.setItem("name",name);
    localStorage.setItem("mobile",mobile);
    localStorage.setItem("email",email);
    localStorage.setItem("password",password);
    localStorage.setItem("course",course);
    localStorage.setItem("dob",dob);
    localStorage.setItem("photo",photo);

    console.log("You Have Successfully Registered");
 message.innerHTML="You Have Successfully Registered";

 }
 
})