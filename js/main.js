function getvalid(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");
    var submit = document.getElementById("submit-form");
    result.setAttribute("class", "alert alert-danger text-center");
    submit.setAttribute("class", " btn btn-danger btn-block");

    if (user == "" && email == "" && pass == "" && confirm == ""){
        result.innerHTML = "All fields are required";
        return false;
    }else if (user.length < 5 || user.length > 15){
        result.innerHTML = "Username must be between 5 and 20 characters";
        return false;
} else if (email.indexOf("@",2) == -1 || email.lastIndexOf(".") < email.indexOf("@")){
        result.innerHTML = "Please enter a valid email";
        return false;
    }else if (pass.length < 8 || pass.length > 20){
        result.innerHTML = "Password must be between 8 and 20 characters";
        return false;
    }else if (pass != confirm){
        result.innerHTML = "Passwords do not match";
        return false;
    }else {
        return true;
    }
}