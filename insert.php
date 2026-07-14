<?php
// Connect to the database
include 'connect.php';

// Check if the form was submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Get the values from the form
    $admin_name = $_POST['admin_name'];
    $admin_email = $_POST['admin_email'];
    $admin_password = $_POST['admin_password'];

    // Check if all fields are filled in
    if ($admin_name == "" || $admin_email == "" || $admin_password == "") {

        echo "All fields are required.";

    } else {

        // Encrypt the password
        $hashed_password = password_hash($admin_password, PASSWORD_BCRYPT);

        // Create the SQL query
        $sql = "INSERT INTO admins (full_name, email, password)
                VALUES ('$admin_name', '$admin_email', '$hashed_password')";

        // Run the query
        if (mysqli_query($conn, $sql)) {

            echo "Registration Successful!";

        } else {

            echo "Error: " . mysqli_error($conn);

        }

    }

} else {

    echo "Please submit the form first.";

}

// Close the database connection
mysqli_close($conn);
?>