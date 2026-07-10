const modal=document.getElementById("modal");

loadStudents();

function loadStudents(){

    fetch("api.php?action=fetch")
    .then(r => r.json())
    .then(data => {
        let html = "";
        data.forEach(s => {
            html += `
            <tr>
            <td>${s.fullName}</td>
            <td>${s.email}</td>
            <td>${s.birthday}</td>
            <td>${s.math}</td>
            <td>${s.english}</td>
            <td>
            <button onclick='editStudent(${JSON.stringify(s)})' class="btn btn-primary">Edit</button>
            <button onclick='deleteStudent(${s.student_id})'  class="btn btn-danger">Delete</button>
            </td>
            </tr>
            `;
        });
        document.getElementById("studentTable").innerHTML=html;
    });

}


document.getElementById("addBtn").onclick = function() {

    document.getElementById("title").innerHTML="Add Student";
    document.getElementById("student_id").value = "";
    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("birthday").value="";
    document.getElementById("math").value="";
    document.getElementById("english").value="";
    modal.style.display="block";

}


document.getElementById("cancelBtn").onclick = function() {
    modal.style.display="none";
}


function editStudent(s) {
    document.getElementById("title").innerHTML="Edit Student";
    document.getElementById("student_id").value = s.student_id;
    document.getElementById("name").value=s.fullName;
    document.getElementById("email").value=s.email;
    document.getElementById("birthday").value=s.birthday;
    document.getElementById("math").value=s.math;
    document.getElementById("english").value=s.english;
    modal.style.display="block";
}


document.getElementById("saveBtn").onclick = function() {

    let form=new FormData();

    form.append("student_id",document.getElementById("student_id").value);
    form.append("fullName",document.getElementById("name").value);
    form.append("email",document.getElementById("email").value);
    form.append("birthday",document.getElementById("birthday").value);
    form.append("math",document.getElementById("math").value);
    form.append("english",document.getElementById("english").value);
    let action=document.getElementById("student_id").value==""?"add":"update";

    fetch("api.php?action="+action, {method:"POST", body:form})
    .then(r => r.text())
    .then(() => {
        modal.style.display = "none";
        loadStudents();
    });
}


function deleteStudent(id) {

    if(confirm("Delete?")) {
        fetch("api.php?action=delete&id="+id)
        .then(()=>loadStudents());
    }
}