 "use server"
//  export const addProduct=async(form:FormData)=>{
//         const title=form.get("title") as string;
//          const price = form.get("price") as string;
//          console.log({title,price:parseFloat(price)});
//     }


const nodemailer = require("nodemailer");
require('dotenv').config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.NODE_MAIL,
        pass: process.env.NODE_MAIL_PASS
    },
});


export const sendMail = async (details :{fullName:string, eMail:string}) =>{
    const {fullName, eMail} = details
    const Mail = {
        from: process.env.NODE_MAIL,
        to: eMail,
        subject: "QUADEK TECHNOLOGIES",
        html: `
        <div style="font-family:Arial, sans-serif; padding:20px; background:#f4f4f4;">
    <div style="max-width:600px; margin:auto; background:white; border-radius:10px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.1);">

      <div style="background:#2563eb; padding:20px; text-align:center;">
        <h1 style="color:white; margin:0;">Welcome to Our Platform</h1>
      </div>

      <div style="padding:30px;">
        <p style="font-size:16px; color:#333;">Hello <strong>${fullName}</strong>,</p>

        <p style="font-size:15px; color:#555;">
          Your registration was successful. We are excited to have you with us.
        </p>

        <div style="
          margin:25px 0;
          padding:15px 20px;
          background:#f0f7ff;
          border-left:4px solid #2563eb;
          border-radius:6px;
          color:#1e40af;
          font-size:15px;
        ">
          <strong>Your account is now active.</strong>
          <br />
          You can log in anytime to explore our features.
        </div>

        <p style="font-size:15px; color:#555; margin-bottom:30px;">
          If you didn’t sign up for this account, kindly ignore this message.
        </p>

        <a href="http://localhost:3000/login"
          style="
            display:inline-block;
            background:#2563eb;
            color:white;
            padding:12px 22px;
            text-decoration:none;
            font-size:15px;
            border-radius:6px;
          "
        >
          Login to Your Account
        </a>

        <p style="font-size:13px; color:#999; margin-top:40px;">
          © ${new Date().getFullYear()} Quadek Technologies. All rights reserved.
        </p>
      </div>

    </div>
  </div>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        </div>
`,
    };

    await transporter.sendMail( Mail, function(err:string) {
        if (err) {
            console.log(err);
        }

    });

    
}

export const addProduct=async(form:{title:string,price:string})=>{
        
         console.log({
            title:form.title,
            price:parseFloat(form.price)});
    }

    