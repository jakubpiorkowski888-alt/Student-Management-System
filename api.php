<?php

$conn = new mysqli("localhost", "root", "", "school");

$action = $_GET['action'];

if($action == "fetch") {

    $sql = "SELECT students.student_id,
    fullName,
    email,
    birthday,
    math,
    english
    FROM students
    LEFT JOIN students_marks
    ON students.student_id = students_marks.student_id";
    $result = $conn -> query($sql);
    $data = [];
    while($row = $result -> fetch_assoc()){
        $data[] = $row;
    }
    echo json_encode($data);
}


if($action == "add") {
    $id = $_POST['student_id'];
    $name = $_POST['fullName'];
    $email = $_POST['email'];
    $birthday = $_POST['birthday'];
    $math = $_POST['math'];
    $english = $_POST['english'];
    $conn->query("INSERT INTO students(fullName,email,birthday)
    VALUES('$name','$email','$birthday')");
    $id=$conn->insert_id;
    $conn->query("INSERT INTO students_marks(student_id,math,english)
    VALUES($id,$math,$english)");
    echo "success";
}


if($action == "update") {
    $id = $_POST['student_id'];
    $name = $_POST['fullName'];
    $email = $_POST['email'];
    $birthday = $_POST['birthday'];
    $math = $_POST['math'];
    $english = $_POST['english'];
    $conn -> query("UPDATE students SET
        fullName = '$name',
        email = '$email',
        birthday = '$birthday'
        WHERE student_id = $id");
    $conn -> query("UPDATE students_marks SET
        math = $math,
        english = $english
        WHERE student_id=$id");
    echo "updated";
}


if($action == "delete") {

    $id = $_GET['id'];
    $conn -> query("DELETE FROM students WHERE student_id = $id");
    echo "deleted";
}

?>