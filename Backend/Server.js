import http, { Server } from 'http'


const MyServer = http.createServer((req,res)=>{
    console.log(req.headers)
    console.log(req.headers.head)
    console.log(req.headers.referer)
    console.log('server created Successfully')
    res.end ("server is running")
})

MyServer.listen (5000,()=>{
    console.log('server is running')
});

// import fs from 'fs'

// fs.stat('./public/assets/newFile.js', (err, file)=>{
//     if(err){
//        return console.log(err)
//     }
//     console.log(file.size)
//     console.log(file)
// })

// import nodemailer from "nodemailer";

// const transporter = nodemailer.createTransport({
//   host: "smtp.gmail.com",
//   port: 465,
//   secure: true, // true for 465
//   auth: {
//     user: "premrb@gmail.com",
//     pass: "gdrcgynwsohuatdh"
//   }
// });

// const mailOptions = {
//   from: "premrb@gmail.com",
//   to: "prem.biradar2001@gmail.com",
//   subject: "Hello Sayli",
//   text: "Hello, my name is Prem"
// };

// transporter.sendMail(mailOptions)
//   .then(info => {
//     console.log("Email sent:", info.response);
//   })
//   .catch(err => {
//     console.log("Error:", err);
//   });




// import nodemailer from "nodemailer";
// import dotenv from "dotenv";

// dotenv.config();

// const mailsender = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// function generateOTP() {
//   return Math.floor(1000 + Math.random() * 9000);
// }

// const otp = generateOTP();


//  const allmails = [ 

//   // "prem.biradar2001@gmail.com",
//   // "sahilkazi0023@gmail.com",
//   // "sanikakamble934@gmail.com",
//   //  "sayalijankar239@gmail.com",
//   // "meghaug1998@gmail.com",
//   // "maheboobdhone05@gmail.com",
//   // "anantsahu21456@gmail.com",
//   // "rohinirajole03@gmail.com",
//   // "vishwadipbadale777@gmail.com"
//   " suraju025@gmail.com"
  
//  ]

// const mailprem = {
//   from: process.env.EMAIL_USER,
//   to: allmails,
//   subject: "Educational",
//   text: ` Your OTP is: ${otp}`
// };

// mailsender.sendMail(mailprem, (err, info) => {
//   if (err) {
//     console.log("❌ Error:", err);
//   } else {
//     console.log("✅ Mail sent successfully");
//     console.log(info.response);
//   }
// });





