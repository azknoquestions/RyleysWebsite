<?php
// Bare Face Beauty - Payment Handler
// This file handles Stripe payment processing and order management

require_once 'vendor/autoload.php'; // You'll need to install Stripe PHP library

// Set your Stripe secret key
\Stripe\Stripe::setApiKey('sk_test_...'); // Replace with your actual Stripe secret key

// Set CORS headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$input = json_decode(file_get_contents('php://input'), true);
$endpoint = $_GET['endpoint'] ?? '';

try {
    switch ($endpoint) {
        case 'create-payment-intent':
            handleCreatePaymentIntent($input);
            break;
            
        case 'process-order':
            handleProcessOrder($input);
            break;
            
        default:
            http_response_code(404);
            echo json_encode(['error' => 'Endpoint not found']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

function handleCreatePaymentIntent($input) {
    $amount = $input['amount']; // Amount in cents
    $currency = $input['currency'] ?? 'usd';
    $orderData = $input['orderData'];
    $cartItems = $input['cartItems'];
    
    // Create payment intent
    $paymentIntent = \Stripe\PaymentIntent::create([
        'amount' => $amount,
        'currency' => $currency,
        'metadata' => [
            'customer_name' => $orderData['firstName'] . ' ' . $orderData['lastName'],
            'customer_email' => $orderData['email'],
            'order_id' => generateOrderId()
        ],
        'shipping' => [
            'name' => $orderData['firstName'] . ' ' . $orderData['lastName'],
            'phone' => $orderData['phone'],
            'address' => [
                'line1' => $orderData['address'],
                'city' => $orderData['city'],
                'state' => $orderData['state'],
                'postal_code' => $orderData['zip'],
                'country' => 'US',
            ],
        ],
    ]);
    
    echo json_encode([
        'client_secret' => $paymentIntent->client_secret,
        'order_id' => $paymentIntent->metadata['order_id']
    ]);
}

function handleProcessOrder($input) {
    $paymentIntentId = $input['paymentIntentId'];
    $orderData = $input['orderData'];
    $cartItems = $input['cartItems'];
    $customerEmail = $input['customerEmail'];
    
    // Retrieve payment intent to verify it was successful
    $paymentIntent = \Stripe\PaymentIntent::retrieve($paymentIntentId);
    
    if ($paymentIntent->status !== 'succeeded') {
        throw new Exception('Payment was not successful');
    }
    
    // Save order to database (you'll need to implement this)
    $orderId = saveOrderToDatabase($paymentIntent, $orderData, $cartItems);
    
    // Send confirmation email
    sendOrderConfirmationEmail($customerEmail, $orderId, $orderData, $cartItems);
    
    // Send notification to store owner
    sendOrderNotificationToOwner($orderId, $orderData, $cartItems);
    
    echo json_encode([
        'success' => true,
        'order_id' => $orderId,
        'message' => 'Order processed successfully'
    ]);
}

function generateOrderId() {
    return 'BFB-' . date('Y') . '-' . strtoupper(substr(uniqid(), -8));
}

function saveOrderToDatabase($paymentIntent, $orderData, $cartItems) {
    // This is a simplified version - you should implement proper database storage
    $orderId = $paymentIntent->metadata['order_id'];
    
    $orderRecord = [
        'order_id' => $orderId,
        'payment_intent_id' => $paymentIntent->id,
        'customer_info' => $orderData,
        'items' => $cartItems,
        'total_amount' => $paymentIntent->amount / 100, // Convert from cents
        'status' => 'paid',
        'created_at' => date('Y-m-d H:i:s'),
        'shipping_address' => [
            'name' => $orderData['firstName'] . ' ' . $orderData['lastName'],
            'address' => $orderData['address'],
            'city' => $orderData['city'],
            'state' => $orderData['state'],
            'zip' => $orderData['zip']
        ]
    ];
    
    // Save to file for now (implement database later)
    $ordersFile = 'orders/' . $orderId . '.json';
    if (!is_dir('orders')) {
        mkdir('orders', 0755, true);
    }
    file_put_contents($ordersFile, json_encode($orderRecord, JSON_PRETTY_PRINT));
    
    return $orderId;
}

function sendOrderConfirmationEmail($customerEmail, $orderId, $orderData, $cartItems) {
    $subject = "Order Confirmation - Bare Face Beauty (Order #{$orderId})";
    
    $itemsList = '';
    $subtotal = 0;
    foreach ($cartItems as $item) {
        $itemTotal = $item['price'] * $item['quantity'];
        $subtotal += $itemTotal;
        $itemsList .= "• {$item['name']} x{$item['quantity']} - $" . number_format($itemTotal, 2) . "\n";
    }
    
    $tax = $subtotal * 0.0875; // 8.75% tax
    $shipping = 5.99;
    $total = $subtotal + $tax + $shipping;
    
    $message = "
Dear {$orderData['firstName']},

Thank you for your order from Bare Face Beauty!

Order Details:
Order Number: {$orderId}
Order Date: " . date('F j, Y') . "

Items Ordered:
{$itemsList}

Order Summary:
Subtotal: $" . number_format($subtotal, 2) . "
Tax: $" . number_format($tax, 2) . "
Shipping: $" . number_format($shipping, 2) . "
Total: $" . number_format($total, 2) . "

Shipping Address:
{$orderData['firstName']} {$orderData['lastName']}
{$orderData['address']}
{$orderData['city']}, {$orderData['state']} {$orderData['zip']}

Your order will be processed and shipped within 1-2 business days. You will receive a tracking number once your order ships.

If you have any questions about your order, please contact us at hello@barefacebeauty.com or call (208) 716-1084.

Thank you for choosing Bare Face Beauty!

Best regards,
Ryley
Bare Face Beauty
";
    
    $headers = [
        'From: hello@barefacebeauty.com',
        'Reply-To: hello@barefacebeauty.com',
        'Content-Type: text/plain; charset=UTF-8'
    ];
    
    mail($customerEmail, $subject, $message, implode("\r\n", $headers));
}

function sendOrderNotificationToOwner($orderId, $orderData, $cartItems) {
    $ownerEmail = 'barefcebeauty@gmail.com'; // Store owner email
    $subject = "New Order Received - #{$orderId}";
    
    $itemsList = '';
    $subtotal = 0;
    foreach ($cartItems as $item) {
        $itemTotal = $item['price'] * $item['quantity'];
        $subtotal += $itemTotal;
        $itemsList .= "• {$item['name']} x{$item['quantity']} - $" . number_format($itemTotal, 2) . "\n";
    }
    
    $tax = $subtotal * 0.0875;
    $shipping = 5.99;
    $total = $subtotal + $tax + $shipping;
    
    $message = "
New order received on Bare Face Beauty website!

Order Details:
Order Number: {$orderId}
Customer: {$orderData['firstName']} {$orderData['lastName']}
Email: {$orderData['email']}
Phone: {$orderData['phone']}

Items Ordered:
{$itemsList}

Order Total: $" . number_format($total, 2) . "

Shipping Address:
{$orderData['firstName']} {$orderData['lastName']}
{$orderData['address']}
{$orderData['city']}, {$orderData['state']} {$orderData['zip']}

Please process this order and prepare for shipment.
";
    
    $headers = [
        'From: noreply@barefacebeauty.com',
        'Reply-To: hello@barefacebeauty.com',
        'Content-Type: text/plain; charset=UTF-8'
    ];
    
    mail($ownerEmail, $subject, $message, implode("\r\n", $headers));
}
?>
