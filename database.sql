CREATE DATABASE school;

USE school;

CREATE TABLE students(
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(100),
    email VARCHAR(100) ,
    birthday DATE
);

CREATE TABLE students_marks(
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    math INT,
    english INT,
    FOREIGN KEY(student_id) REFERENCES students(student_id)
    ON DELETE CASCADE
);