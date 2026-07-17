function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let role = document.getElementById("role").value;
    if(role === "Citizen"){
        if(username === "citizen" && password === "1234"){
            localStorage.setItem("userRole","Citizen");
            window.location.href="dashboard.html";
        }
        else{
            document.getElementById("message").innerHTML="Invalid Citizen Credentials";
        }
    }
    else{
        if(username==="officer" && password==="1234"){
            localStorage.setItem("userRole","Officer");
            window.location.href="officer.html";
        }
        else{
            document.getElementById("message").innerHTML="Invalid Officer Credentials";
        }
    }
}