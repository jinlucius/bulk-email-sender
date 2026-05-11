/////////////////////////////
// IMPORT PACKAGES
/////////////////////////////

const express = require("express");

const multer = require("multer");

const cors = require("cors");

require("dotenv").config();


/////////////////////////////
// IMPORT SERVICES
/////////////////////////////

// Send email service
const sendMail = require("./services/mailer");

// Gemini AI reply generator
const generateReply = require("./services/ai");

// PDF reader service
const readPDF = require("./services/pdfReader");

// Email extractor service
const extractEmails = require("./services/emailExtractor");


/////////////////////////////
// CREATE EXPRESS APP
/////////////////////////////

const app = express();


/////////////////////////////
// MIDDLEWARE
/////////////////////////////

app.use(express.json());

app.use(cors());


/////////////////////////////
// MULTER SETUP
// Used for file uploads
/////////////////////////////

const upload = multer({

  dest: "uploads/",

});


/////////////////////////////
// HOME ROUTE
/////////////////////////////

app.get("/", (req, res) => {

  res.send("AI Email Agent Running 🚀");

});


/////////////////////////////
// TEST AI ROUTE
/////////////////////////////

app.get("/test-ai", async (req, res) => {

  try {

    // Fake HR email
    const hrEmail = `
    Hello Suraj,
    Can you share your updated resume and availability?
    `;

    // Generate AI reply
    const reply =
    await generateReply(hrEmail);

    res.json({

      success: true,

      aiReply: reply,

    });

  }

  catch(error){

    console.log(error);

    res.status(500).json({

      success:false,

      error:error.message

    });
  }

});


/////////////////////////////
// SEND TEST EMAIL ROUTE
/////////////////////////////

app.get("/send-mail", async (req, res) => {

  try {

    // Sample message
    const aiReply = `
Thank you for reaching out.

Please find my resume attached.

I am available for an interview anytime after 3 PM.

Best Regards,
Suraj Panchal
`;

    // Send email
    await sendMail(

      "udaypanchal5454@gmail.com",

      "Application Response",

      aiReply

    );

    res.json({

      success: true,

      message: "Email sent successfully 🚀",

    });

  }

  catch(error){

    console.log(error);

    res.status(500).json({

      success:false,

      error:error.message

    });
  }

});


/////////////////////////////
// PDF UPLOAD ROUTE
/////////////////////////////

app.post(

  "/upload-pdf",

  upload.fields([

    { name: "pdf", maxCount: 1 },

    { name: "resume", maxCount: 1 },

  ]),

  async (req, res) => {

    try {

      /////////////////////////////
      // GET FILES
      /////////////////////////////

      // HR PDF
      const pdfFile =
      req.files["pdf"][0];

      // Resume
      const resumeFile =
      req.files["resume"][0];

      /////////////////////////////
      // GET COVER LETTER
      /////////////////////////////

      const coverLetter =
      req.body.coverLetter;

      /////////////////////////////
      // DEBUG LOGS
      /////////////////////////////

      console.log("PDF FILE:");
      console.log(pdfFile);

      console.log("RESUME FILE:");
      console.log(resumeFile);

      console.log("COVER LETTER:");
      console.log(coverLetter);

      /////////////////////////////
      // READ PDF TEXT
      /////////////////////////////

      const pdfText =
      await readPDF(pdfFile.path);

      console.log("PDF TEXT:");
      console.log(pdfText);

      /////////////////////////////
      // EXTRACT EMAILS
      /////////////////////////////

      const emails =
      extractEmails(pdfText);

      console.log("EMAILS FOUND:");
      console.log(emails);

      /////////////////////////////
// SUCCESS + FAILED ARRAYS
/////////////////////////////

const successEmails = [];

const failedEmails = [];


/////////////////////////////
// SEND EMAILS
/////////////////////////////

for(const email of emails){

  const result =
  await sendMail(

    email,

    "Job Application",

    coverLetter,

    resumeFile.path

  );

  /////////////////////////////
  // SUCCESS EMAIL
  /////////////////////////////

  if(result.success){

    successEmails.push(email);

    console.log(
      `✅ Mail sent to ${email}`
    );
  }

  /////////////////////////////
  // FAILED EMAIL
  /////////////////////////////

  else{

    failedEmails.push({

      email:email,

      reason:result.error

    });

    console.log(
      `❌ Failed: ${email}`
    );
  }

}


/////////////////////////////
// FINAL RESPONSE
/////////////////////////////

res.json({

  success:true,

  totalEmails:
  emails.length,

  successCount:
  successEmails.length,

  failedCount:
  failedEmails.length,

  successEmails,

  failedEmails,

  message:
  "Email process completed 🚀"

});
    }

    catch(error){

      console.log(error);

      res.status(500).json({

        success:false,

        error:error.message

      });

    }

});


/////////////////////////////
// START SERVER
/////////////////////////////

const PORT = 5000;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});