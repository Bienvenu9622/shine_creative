<?php
/**
 * Shine Creative - Newsletter Subscription Handler
 * This script processes newsletter subscription requests
 */

// Replace with your actual receiving email address
$receiving_email_address = 'info@shinecreat.com';

// Only process POST requests
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Get and sanitize email
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);

    // Validate email
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "Please provide a valid email address.";
        exit;
    }

    // Build the email content
    $email_subject = "New Newsletter Subscription";
    $email_content = "New newsletter subscription request:\n\n";
    $email_content .= "Email: $email\n";
    $email_content .= "Date: " . date('Y-m-d H:i:s') . "\n";

    // Build the email headers
    $email_headers = "From: Newsletter <noreply@shinecreat.com>\r\n";
    $email_headers .= "Reply-To: $email\r\n";
    $email_headers .= "X-Mailer: PHP/" . phpversion();

    // Send the email
    if (mail($receiving_email_address, $email_subject, $email_content, $email_headers)) {
        http_response_code(200);
        echo "Thank you for subscribing to our newsletter!";
    } else {
        http_response_code(500);
        echo "Oops! Something went wrong. Please try again later.";
    }

} else {
    // Not a POST request
    http_response_code(403);
    echo "There was a problem with your subscription, please try again.";
}
?>
