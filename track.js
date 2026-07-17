loadComplaints();

function loadComplaints(){
    let complaints = getComplaints();
    let list = document.getElementById("complaintList");
    list.innerHTML="";
    if(complaints.length===0){
        list.innerHTML="<h2>No Complaints Registered</h2>";
        return;
    }
    complaints.forEach(function(c){
    list.innerHTML += `
    <div class="card">
        <h2>${c.id}</h2>
        <p> <b>Name:</b> ${c.name}</p>
        <p><b>Department:</b> ${c.department}</p>
        <p><b>Location:</b>${c.location}</p>
        <p><b>Complaint:</b>${c.title} </p>
        <p><b>Description:</b>${c.description}</p>
        <p><b>Status</b></p>
        <div class="status">${c.status}</div>
    </div>
    `;
    });
}