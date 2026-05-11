import "./Features.css";

import {
  FaRobot,
  FaFilePdf,
  FaPaperPlane,
  FaBolt
} from "react-icons/fa";

function Features() {

  const data = [

    {
      icon: <FaFilePdf />,
      title: "PDF Email Extraction",
      desc:
      "Extract recruiter emails instantly from HR PDFs using AI powered parsing."
    },

    {
      icon: <FaPaperPlane />,
      title: "Auto Resume Sending",
      desc:
      "Send resumes and premium applications to hundreds of recruiters automatically."
    },

    {
      icon: <FaRobot />,
      title: "AI Cover Letters",
      desc:
      "Generate luxury and professional cover letters in seconds using AI."
    },

    {
      icon: <FaBolt />,
      title: "Fast Processing",
      desc:
      "Lightning fast workflow with smooth automation and smart delivery."
    }

  ];

  return (

    <section className="features">

      <div className="featuresTop">

        <p className="featureTag">
          FEATURES
        </p>

        <h2>
          Powerful AI Features <br />
          For Smart Job Hunters
        </h2>

      </div>

      <div className="featureGrid">

        {
          data.map((item, index) => (

            <div
              className="featureCard"
              key={index}
            >

              <div className="featureIcon">
                {item.icon}
              </div>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.desc}
              </p>

            </div>
          ))
        }

      </div>

    </section>
  );
}

export default Features;