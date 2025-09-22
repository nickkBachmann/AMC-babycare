<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer-master/src/Exception.php';
require 'PHPMailer-master/src/PHPMailer.php';
require 'PHPMailer-master/src/SMTP.php';

// Verifica que los datos fueron enviados
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = $_POST["name"] ?? "";
    $message = $_POST["message"] ?? "";
    $contact = $_POST["contact"] ?? "";
    $contact_info = $_POST["contact_info"] ?? "";

    // Validar que no estén vacíos
    if (empty($name) || empty($message) || empty($contact_info)) {
        echo json_encode(["status" => "error", "message" => "All fields are required."]);
        exit;
    }

    $mail = new PHPMailer(true);

    try {
        // Configuración del servidor SMTP de Gmail
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'nbachmann2020@gmail.com'; // ⚠️ Tu correo de Gmail
        $mail->Password = 'jeeb bsbb bfuv tuow'; // ⚠️ Tu clave de aplicación
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port = 465;

        // Remitente y destinatario
        $mail->setFrom('nbachmann2020@gmail.com', 'Nick');
        $mail->addAddress('nbachmann2016@yahoo.com'); // Cambia esto

        // Contenido del correo
        $mail->isHTML(true);
        $mail->Subject = 'Nuevo mensaje de contacto';
        $mail->Body = "
            <h3>Nuevo mensaje de contacto</h3>
            <p><strong>Name:</strong> $name</p>
            <p><strong>Message:</strong> $message</p>
            <p><strong>Contact method:</strong> $contact</p>
            <p><strong>Contact info:</strong> $contact_info</p>
        ";

        // Enviar
        $mail->send();
        echo json_encode(["status" => "success", "message" => "Message sent! :)"]);
    } catch (Exception $e) {
        echo json_encode(["status" => "error", "message" => "Message could not be sent. Error: {$mail->ErrorInfo}"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request."]);
}
?>
