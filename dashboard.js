let today = new Date();
document.getElementById("date").innerHTML = today.toDateString();
function logout(){
    localStorage.removeItem("userRole");
}