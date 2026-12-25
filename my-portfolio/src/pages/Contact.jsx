import "./Contact.css";
import earth from "../../src/assets/earth/earth.png"
import {
  FaUser,
  FaEnvelope,
  FaRegCommentDots,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-title" data-aos="fade-up">
        <span>CONTACT</span>

        <h2>Let's Work Together</h2>

        <p>
          Have a project in mind or just want to say hello?
          Feel free to contact me anytime.
        </p>
      </div>

      <div className="contact-container">

        {/* Left Side */}

        <div className="contact-form" data-aos="fade-right">

          <form>

            <div className="input-box">
              <FaUser className="icon" />
              <input
                type="text"
                placeholder="Your Name"
              />
            </div>

            <div className="input-box">
              <FaEnvelope className="icon" />
              <input
                type="email"
                placeholder="Your Email"
              />
            </div>

            <div className="input-box">
              <FaRegCommentDots className="icon" />
              <input
                type="text"
                placeholder="Subject"
              />
            </div>

            <textarea
              rows="7"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

        {/* Right Side */}

        <div className="contact-right" data-aos="fade-left">

          <img
            src={earth}
            alt="Earth"
            className="earth-image"
          />

        </div>

      </div>

    </section>
  );
}

export default Contact;