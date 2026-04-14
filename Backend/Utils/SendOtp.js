
import nodemailer from "nodemailer";


import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve("../.env")   // backend/.env
});




const mailsender = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
});

function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000);
}

const otp = generateOTP();


 const allmails = [ 

  // "prem.biradar2001@gmail.com",
  // "sahilkazi0023@gmail.com",
  // "sanikakamble934@gmail.com",
  //  "sayalijankar239@gmail.com",
  // "meghaug1998@gmail.com",
  // "maheboobdhone05@gmail.com",
  // "anantsahu21456@gmail.com",
  // "rohinirajole03@gmail.com",
  // "vishwadipbadale777@gmail.com"
  " suraju025@gmail.com"
  
 ]

const mailprem = {
  from: process.env.EMAIL_USER,
  to: allmails,
  subject: "Educational",
  text: ` Your OTP is: ${otp}`
};

mailsender.sendMail(mailprem, (err, info) => {
  if (err) {
    console.log("❌ Error:", err);
  } else {
    console.log("✅ Mail sent successfully");
    console.log(info.response);
  }
});





