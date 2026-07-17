function registerComplaint(){
    let name = document.getElementById("name").value.trim();
    let phone =document.getElementById("phone").value.trim();
    let location = document.getElementById("location").value.trim();
    let department = document.getElementById("department").value;
    let title =document.getElementById("title").value.trim();
    let description = document.getElementById("description").value.trim();
    if( name==="" ||phone==="" ||location==="" ||department==="" ||title==="" ||description===""){
        alert("Please fill all fields.");
        return;
    }
    let complaints = getComplaints();
    let complaint = {
        id:"CMP"+Date.now(),
        name:name,
        phone:phone,
        location:location,
        department:department,
        title:title,
        description:description,
        status:"Complaint Registered",
        feedback:"",
        rating:0
    };
    complaints.push(complaint);
    saveComplaints(complaints);
    alert("Complaint Registered Successfully\n\nComplaint ID : " + complaint.id);
    window.location.href="track.html";
}