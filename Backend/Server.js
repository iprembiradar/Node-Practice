// import http, { Server } from 'http'
// import fs from "fs"

// const MyServer = http.createServer((req,res)=>{
//     console.log(req.headers)
    // console.log(req.headers.head)
    // console.log(req.headers.referer)
//     console.log('server created Successfully')
//     res.end ("server is running")
// })

// MyServer.listen (5000,()=>{
//     console.log('server is running')
// });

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

// import nodemailer from 'nodemailer'
// import dotenv from 'dotenv'
// import path from 'path'
// import { info } from 'console'
// import { text } from 'stream/consumers'

// dotenv.config()

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS
//   }
// })

// const recipients = [
//   "prem.biradar2001@gmail.com",
//   "sahilkazi0023@gmail.com",
//   "sanikakamble934@gmail.com",
//    "sayalijankar239@gmail.com",
//   "meghaug1998@gmail.com",
//   "maheboobdhone05@gmail.com",
//   "anantsahu21456@gmail.com",
//   "rohinirajole03@gmail.com",
//   "vishwadipbadale777@gmail.com"

 
// ]

// const mailoption = {
//   from: process.env.EMAIL_USER,
//   to: recipients,
//   subject: "Hello Student - Test Mail",
//   html: `
//     <!DOCTYPE html>
//     <html>
//     <body style="font-family: Arial; background:#f4f4f4; padding:20px;">
//       <div style="background:#ffffff; padding:20px; border-radius:6px;">
        
//         <h2>Ram Ram Sabko🙏 </h2>

//         <!-- IMAGE -->
//         <img src="cid:mailimage" 
//              style="width:100%; max-width:500px; border-radius:6px;" />

//         <p>This is a simple test email.</p>
//         <p>Or Batavo Sablog kaise ho... Sab Kuch Theek chal raha hai na</p>

//         <!-- LINK -->
//         <a href="https://www.instagram.com/andhadoon?igsh=MXBhMmtmbGhhMGV1aQ==" 
//            style="display:inline-block; margin-top:10px; padding:10px 15px;
//                   background:#2f80ed; color:white; text-decoration:none;
//                   border-radius:4px;">
//           Visit Website
//         </a>

//         <p style="margin-top:20px;">Regards,<br><b>Prem</b></p>

//       </div>
//     </body>
//     </html>
//   `,

 
//   attachments: [
//     {
//       filename: "maharaj.jpg",
//       path: path.resolve("public/assets/maharaj.jpg"),
//       cid: "mailimage"   // same as src="cid:mailimage"
//     },
//      {
//       filename: "PremKaResume.pdf",
//       path: path.resolve("public/assets/premresume.pdf")  
//     }
//   ]
// }

// transporter.sendMail(mailoption, (err, info) => {
//   if (err) {
//     console.log("❌ Error while sending mail", err)
//   } else {
//     console.log("✅ Mail sent successfully")
//     console.log(info.response)
//   }
// })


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





const registerStude = async (req , res)=>{
  const data = { name , age ,address, age, rolLNo, gender} = req.body 

  if ( !name || !age ||!roll ||!gender||) {
    return req.server(400).json ({
      success: false,

    })
    
  }
  }

  const StudentExist = await Student.findOne($or: [{email},{password}])
  if (StudentExist) {
    return res.status (403).json ({
      success : false,
      massage : "filds requird "
    
    })
  }

  const student = student.create ({
    nam , age ,
    address, 
    age, 
    rolLNo, 
    gender
  }) 

  res.status(201).json ({
    success : onkeydown, 
    massage : "send Successfylly"
  })