import { useEffect, useRef } from "react";

import gsap from "gsap";

import "./Hero.css";

function Hero() {

  const titleRef = useRef();

  const descRef = useRef();

  const btnRef = useRef();

  const cardRef = useRef();

  useEffect(() => {

    gsap.fromTo(

      titleRef.current,

      {
        opacity: 0,
        y: 100,
      },

      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",
      }
    );

    gsap.fromTo(

      descRef.current,

      {
        opacity: 0,
        y: 60,
      },

      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.4,
      }
    );

    gsap.fromTo(

      btnRef.current,

      {
        opacity: 0,
        y: 40,
      },

      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.7,
      }
    );

    gsap.fromTo(

      cardRef.current,

      {
        opacity: 0,
        scale: 0.7,
        rotate: -10,
      },

      {
        opacity: 1,
        scale: 1,
        rotate: 0,
        duration: 1.4,
        ease: "power4.out",
      }
    );

  }, []);

  return (

    <section className="hero">

      {/* LEFT */}

      <div className="heroContent">

        <p className="heroTag">

          AI AUTOMATION PLATFORM
        </p>

        <h1 ref={titleRef}>

          Automate Your
          Entire Job Hunt
          With AI.

        </h1>

        <p
          className="heroDesc"
          ref={descRef}
        >

          Upload HR PDFs,
          extract recruiter emails,
          send resumes and
          premium cover letters
          automatically in seconds.

        </p>

        <div
          className="heroBtns"
          ref={btnRef}
        >

          <button className="primaryBtn">

            Start Sending

          </button>

          <button className="outlineBtn">

            Watch Demo

          </button>

        </div>

      </div>

      {/* RIGHT */}

      <div
        className="heroVisual"
        ref={cardRef}
      >

        <div className="glassCard">

          <div className="topRow">

            <div className="dot red"></div>

            <div className="dot yellow"></div>

            <div className="dot green"></div>

          </div>

          <div className="cardContent">

            <h3>
              Resume Sent 🚀
            </h3>

            <p>
              128 Emails Delivered
            </p>

            <div className="stats">

              <div className="statBox">

                <h2>98%</h2>

                <span>Success</span>

              </div>

              <div className="statBox">

                <h2>2.4k</h2>

                <span>Applications</span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;