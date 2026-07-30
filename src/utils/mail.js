import nodemailer from "nodemailer";

const sendMail = {}
// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: "fosselewilfried@gmail.com",
        pass: "yado lfrj uzcf uody",
    },
});

try {
    await transporter.verify();
    console.log("Server is ready to take our messages");
} catch (err) {
    console.error("Verification failed:", err);
}

try {
    const info = await transporter.sendMail({
        from: '"Example Team" <fosselewilfried@gmail.com>', // sender address
        to: " fosseletazon@gmail.com", // list of recipients
        subject: "Hello", // subject line
        text: "Hello world?", // plain text body
        html: "<b>Hello world?</b>", // HTML body
    });

    console.log("Message sent: %s", info.messageId);
    // Preview URL is only available when using an Ethereal test account
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
    console.error("Error while sending mail:", err);
}