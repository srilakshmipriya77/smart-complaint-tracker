loadComplaints();
function loadComplaints(){
    let complaints = getComplaints();
    let container = document.getElementById("complaintContainer");
    container.innerHTML="";
    if(complaints.length===0){
        container.innerHTML="<h2>No Complaints Found</h2>";
        return;
    }
    complaints.forEach(function(c,index){
    container.innerHTML += `
    <div class="card">
        <h2>${c.id}</h2>
        <p><b>Name:</b> ${c.name}</p>
        <p><b>Department:</b> ${c.department}</p>
        <p><b>Location:</b> ${c.location}</p>
        <p><b>Title:</b> ${c.title}</p>
        <p><b>Description:</b> ${c.description}</p>
        <p><b>Status:</b>${c.status}</span></p>
        <select id="status${index}">
            <option>Complaint Registered</option>
            <option>Department Assigned</option>
            <option>Officer Assigned</option>
            <option>Inspection</option>
            <option>Work in Progress</option>
            <option>Completed</option>
            <option>Citizen Verified</option>
            <option>Closed</option>
        </select>
        <p> <b>Rating:</b> ${c.rating || "Not Rated"} </p>
        <p> <b>Feedback:</b> ${c.feedback || "No Feedback"} </p>
        <button onclick="updateStatus(${index})"> Update Status</button>
    </div>`;
    });
}
function updateStatus(index){
    let complaints = getComplaints();
    let status = document.getElementById("status"+index).value;
    complaints[index].status = status;
    saveComplaints(complaints);
    loadComplaints();
}