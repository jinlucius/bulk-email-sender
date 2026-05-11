/////////////////////////////
// IMPORT NODEMAILER
/////////////////////////////

const nodemailer = require("nodemailer");


/////////////////////////////
// CREATE TRANSPORTER
/////////////////////////////

const transporter =
nodemailer.createTransport({

  service: "gmail",

  auth: {

    user: process.env.EMAIL,

    pass: process.env.EMAIL_PASSWORD,

  },

});


/////////////////////////////
// SEND MAIL FUNCTION
/////////////////////////////

async function sendMail(

  to,
  subject,
  text,
  resumePath

){

  try {

    await transporter.sendMail({

      from: process.env.EMAIL,

      to,

      subject,

      text,

      attachments: [

        {

          filename:
          "Suraj_Panchal_Resume.pdf",

          path: resumePath,

        },

      ],

    });

    console.log(
      `Email sent to ${to}`
    );

    /////////////////////////////
    // SUCCESS RETURN
    /////////////////////////////

    return {

      success:true,

      email:to

    };

  }

  catch(error){

    console.log(
      `Failed: ${to}`
    );

    /////////////////////////////
    // FAILED RETURN
    /////////////////////////////

    return {

      success:false,

      email:to,

      error:error.message

    };

  }

}

/////////////////////////////
// EXPORT FUNCTION
/////////////////////////////

module.exports = sendMail;