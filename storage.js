function getComplaints(){
    let complaints = localStorage.getItem("complaints");
    if(complaints){
        return JSON.parse(complaints);
    }
    return [];
}

function saveComplaints(complaints){
    localStorage.setItem(
    "complaints",
    JSON.stringify(complaints)
    );
}