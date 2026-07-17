loadCompletedComplaints();

function loadCompletedComplaints(){
    let complaints = getComplaints();
    let container =
    document.getElementById("feedbackContainer");
    container.innerHTML="";
    let completed =
    complaints.filter(function(c){
    return c.status==="Completed"
    || c.status==="Closed";
    });
    if(completed.length===0){
    container.innerHTML="<h2>No Completed Complaints</h2>";
    return;
    }
    completed.forEach(function(c){
    let index = complaints.findIndex(function(item){
    return item.id===c.id;
    });
    container.innerHTML +=`
    <div class="card">
        <h2>${c.id}</h2>
        <p> <b>${c.title}</b> </p>
        <p> ${c.description} </p>
        <select id="rating${index}">
            <option value="5"> ★★★★★ </option>
            <option value="4"> ★★★★☆  </option>
            <option value="3"> ★★★☆☆ </option>
            <option value="2"> ★★☆☆☆ </option>
            <option value="1"> ★☆☆☆☆ </option>
        </select>
        <textarea id="comment${index}"  placeholder="Write your feedback"> ${c.feedback} </textarea>
        <button onclick="saveFeedback(${index})"> Submit Feedback </button>
    </div>
    `;
    });
}

function saveFeedback(index){
    let complaints = getComplaints();

    let rating = document.getElementById("rating"+index).value;
    let comment =document.getElementById("comment"+index).value;
    complaints[index].rating = rating;
    complaints[index].feedback = comment;
    saveComplaints(complaints);
    alert("Feedback Submitted Successfully");
}