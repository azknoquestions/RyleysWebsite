<?php
/**
 * Contact Form Handler for Serenity Skin Studio
 * 
 * This file handles form submissions from the booking form.
 * Configure your email settings below.
 */

// Configuration
$to_email = "hello@serenityskin.studio"; // Change to your email
$from_email = "noreply@serenityskin.studio"; // Change to your domain
$subject_prefix = "New Booking Request - ";

// Enable CORS for AJAX requests
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only process POST requests
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

// Get JSON input
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// Fallback to form data if JSON is not available
if (!$data) {
    $data = $_POST;
}

// Validate required fields
$required_fields = ['firstName', 'lastName', 'email', 'phone', 'service', 'date', 'time'];
$errors = [];

foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        $errors[] = ucfirst($field) . " is required";
    }
}

// Validate email
if (!empty($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Invalid email address";
}

// Validate phone (basic validation)
if (!empty($data['phone'])) {
    $phone = preg_replace('/[^0-9]/', '', $data['phone']);
    if (strlen($phone) < 10) {
        $errors[] = "Invalid phone number";
    }
}

// Return errors if any
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(["errors" => $errors]);
    exit;
}

// Sanitize data
$firstName = htmlspecialchars($data['firstName']);
$lastName = htmlspecialchars($data['lastName']);
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars($data['phone']);
$service = htmlspecialchars($data['service']);
$date = htmlspecialchars($data['date']);
$time = htmlspecialchars($data['time']);
$concerns = htmlspecialchars($data['concerns'] ?? '');

// Format date and time
$appointment_datetime = date('l, F j, Y \a\t g:i A', strtotime($date . ' ' . $time));

// Create email content
$email_subject = $subject_prefix . $firstName . ' ' . $lastName;

$email_body = "
<html>
<head>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        .header { background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .info-row { margin-bottom: 10px; }
        .label { font-weight: 600; color: #333; }
        .value { color: #666; }
        .concerns { background: #f8f9fa; padding: 15px; border-radius: 6px; margin-top: 15px; }
    </style>
</head>
<body>
    <div class='header'>
        <h2 style='margin: 0; color: #007AFF;'>New Booking Request</h2>
        <p style='margin: 5px 0 0 0; color: #666;'>Received on " . date('F j, Y \a\t g:i A') . "</p>
    </div>
    
    <div class='info-row'>
        <span class='label'>Name:</span> 
        <span class='value'>$firstName $lastName</span>
    </div>
    
    <div class='info-row'>
        <span class='label'>Email:</span> 
        <span class='value'>$email</span>
    </div>
    
    <div class='info-row'>
        <span class='label'>Phone:</span> 
        <span class='value'>$phone</span>
    </div>
    
    <div class='info-row'>
        <span class='label'>Service:</span> 
        <span class='value'>$service</span>
    </div>
    
    <div class='info-row'>
        <span class='label'>Requested Date & Time:</span> 
        <span class='value'>$appointment_datetime</span>
    </div>";

if (!empty($concerns)) {
    $email_body .= "
    <div class='concerns'>
        <div class='label'>Skin Concerns/Notes:</div>
        <div style='margin-top: 8px; line-height: 1.5;'>$concerns</div>
    </div>";
}

$email_body .= "
    <div style='margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #888; font-size: 12px;'>
        This booking request was submitted through your website contact form.
    </div>
</body>
</html>";

// Email headers
$headers = [
    'From: ' . $from_email,
    'Reply-To: ' . $email,
    'Content-Type: text/html; charset=UTF-8',
    'MIME-Version: 1.0'
];

// Send email
$mail_sent = mail($to_email, $email_subject, $email_body, implode("\r\n", $headers));

if ($mail_sent) {
    // Log the booking (optional)
    $log_entry = date('Y-m-d H:i:s') . " - Booking request from $firstName $lastName ($email) for $service on $appointment_datetime\n";
    file_put_contents('booking_log.txt', $log_entry, FILE_APPEND | LOCK_EX);
    
    // Send confirmation email to client
    $client_subject = "Booking Request Received - Serenity Skin Studio";
    $client_body = "
    <html>
    <head>
        <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
            .header { background: linear-gradient(135deg, #007AFF, #34C759); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
            .content { line-height: 1.6; color: #333; }
            .highlight { background: #f8f9fa; padding: 15px; border-radius: 6px; margin: 15px 0; }
        </style>
    </head>
    <body>
        <div class='header'>
            <h2 style='margin: 0;'>Thank You, $firstName!</h2>
            <p style='margin: 5px 0 0 0; opacity: 0.9;'>Your booking request has been received</p>
        </div>
        
        <div class='content'>
            <p>Thank you for your interest in our services. We've received your booking request and will contact you within 24 hours to confirm your appointment.</p>
            
            <div class='highlight'>
                <strong>Your Request Details:</strong><br>
                Service: $service<br>
                Requested Date & Time: $appointment_datetime<br>
                Contact: $phone
            </div>
            
            <p>If you have any questions or need to make changes to your request, please don't hesitate to contact us.</p>
            
            <p>We look forward to helping you achieve your skincare goals!</p>
            
            <p>Best regards,<br>
            <strong>Sarah Johnson</strong><br>
            Serenity Skin Studio</p>
        </div>
    </body>
    </html>";
    
    $client_headers = [
        'From: ' . $from_email,
        'Content-Type: text/html; charset=UTF-8',
        'MIME-Version: 1.0'
    ];
    
    mail($email, $client_subject, $client_body, implode("\r\n", $client_headers));
    
    // Return success response
    echo json_encode([
        "success" => true,
        "message" => "Booking request submitted successfully! We'll contact you within 24 hours to confirm."
    ]);
} else {
    // Return error response
    http_response_code(500);
    echo json_encode([
        "error" => "Failed to send booking request. Please try again or contact us directly."
    ]);
}
?>
