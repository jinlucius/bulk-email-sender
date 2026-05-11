import "./UploadSection.css";

import { useState } from "react";

function UploadSection() {

  const [pdf, setPdf] = useState(null);

  const [resume, setResume] =
    useState(null);

  const [coverLetter, setCoverLetter] =
    useState("");

  const [loading, setLoading] =
    useState(false);
   
    const [result, setResult] =
useState(null);


  // SEND FUNCTION
  const handleSend = async () => {

    if (!pdf || !resume) {

      alert(
        "Upload PDF and Resume first"
      );

      return;
    }

    try {

      setLoading(true);

      const formData =
        new FormData();

      formData.append("pdf", pdf);

      formData.append(
        "resume",
        resume
      );

      formData.append(
        "coverLetter",
        coverLetter
      );

      const response =
        await fetch(
          "http://localhost:5000/upload-pdf",
          {
            method:"POST",
            body:formData,
          }
        );

      const data =
        await response.json();
        setResult(data);

        setShowForm(false);

      console.log(data);

      alert(
        "Emails sent successfully 🚀"
      );

    } catch (error) {

      console.log(error);

      alert("Something went wrong");
    }

    finally {

      setLoading(false);
    }
  };

  return (

    <section className="uploadSection">

      <div className="uploadTop">

        <p>
          AUTOMATION
        </p>

        <h2>
          Send Resumes <br />
          With One Click
        </h2>

      </div>

      <div className="uploadCard">

        {/* PDF */}

        <div className="inputBox">

          <label>
            Upload HR PDF
          </label>

          <input
            type="file"
            accept=".pdf"
            onChange={(e)=>
              setPdf(
                e.target.files[0]
              )
            }
          />

        </div>

        {/* RESUME */}

        <div className="inputBox">

          <label>
            Upload Resume
          </label>

          <input
            type="file"
            accept=".pdf"
            onChange={(e)=>
              setResume(
                e.target.files[0]
              )
            }
          />

        </div>

        {/* COVER LETTER */}

        <div className="inputBox">

          <label>
            Premium Cover Letter
          </label>

          <textarea

            placeholder=
            "Write your premium AI cover letter..."

            value={coverLetter}

            onChange={(e)=>
              setCoverLetter(
                e.target.value
              )
            }

          />

        </div>

        {/* BUTTON */}

        <button
          className="sendBtn"
          onClick={handleSend}
        >

          {
            loading
            ?
            "Sending..."
            :
            "Send Emails 🚀"
          }

        </button>

        {
  result && (

    <div className="resultBox">

      {/* TOTAL */}

      <div className="resultCard">

        <h2>
          {result.totalEmails}
        </h2>

        <p>
          Total Emails
        </p>

      </div>

      {/* SUCCESS */}

      <div className="resultCard success">

        <h2>
          {result.successCount}
        </h2>

        <p>
          Success
        </p>

      </div>

      {/* FAILED */}

      <div className="resultCard failed">

        <h2>
          {result.failedCount}
        </h2>

        <p>
          Failed
        </p>

      </div>

    </div>
  )
}

      </div>

   </section>
  );
}

export default UploadSection;