import { Mail, Phone, BriefcaseBusiness, Send } from 'lucide-react';

function Contact({ data }) {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <article className="contact-panel reveal">
          <span className="section-kicker">Contact</span>
          <h2>Let's Build Something Innovative</h2>
          <p className="contact-copy">Have an interesting project, internship opportunity, or collaboration idea? Let's connect.</p>

          <div className="contact-list">
            <div className="contact-row">
              <span className="contact-icon"><Mail size={19} /></span>
              <div>
                <span className="contact-label">Email</span>
                <a href={`mailto:${data.email}`}>{data.email}</a>
              </div>
            </div>
            <div className="contact-row">
              <span className="contact-icon"><Phone size={19} /></span>
              <div>
                <span className="contact-label">Phone</span>
                <a href="tel:+916382762614">{data.phone}</a>
              </div>
            </div>
            <div className="contact-row">
              <span className="contact-icon"><BriefcaseBusiness size={19} /></span>
              <div>
                <span className="contact-label">LinkedIn</span>
                <a href={data.linkedin} target="_blank" rel="noreferrer">Vasanthraj S LinkedIn</a>
              </div>
            </div>
          </div>
        </article>

        <article className="contact-form-card reveal">
          <form className="contact-form">
            <div className="form-grid">
              <label>
                <span>Name</span>
                <input type="text" name="name" placeholder="Your name" />
              </label>
              <label>
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" />
              </label>
            </div>
            <label>
              <span>Subject</span>
              <input type="text" name="subject" placeholder="Project / Internship / Collaboration" />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="6" placeholder="Tell me about your idea..." />
            </label>
            <button className="btn btn-primary submit-button" type="button">
              <Send size={14} /> Send Message
            </button>
            <p className="form-note">Frontend form structure ready for backend/email integration.</p>
          </form>
        </article>
      </div>
    </section>
  );
}

export default Contact;
