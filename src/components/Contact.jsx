import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Project enquiry — ${data.get('type') || 'Architectural design'}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || 'Not provided'}`,
      `Project type: ${data.get('type') || 'Not specified'}`,
      `Location: ${data.get('location') || 'Not provided'}`,
      `Budget: ${data.get('budget') || 'Not provided'}`,
      '',
      data.get('message'),
    ].join('\n');
    window.location.href = `mailto:hello@adeyemiokafor.design?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="pad contact" id="contact">
      <div className="container">
        <div className="section-intro reveal">
          <div><p className="eyebrow">Contact</p><h2 className="h-serif">START WITH THE BRIEF.</h2></div>
          <span className="section-index">07 / 07</span>
        </div>

        <div className="contact-grid">
          <div className="contact-copy reveal">
            <p className="lead">A project does not need to be fully defined before the conversation starts. Share what you know — type, location, scope and what you are trying to achieve.</p>
            <div className="contact-lines">
              <a href="mailto:hello@adeyemiokafor.design"><span>Email</span>hello@adeyemiokafor.design</a>
              <a href="https://wa.me/2340000000000" target="_blank" rel="noreferrer"><span>WhatsApp</span>Start a chat ↗</a>
              <div><span>Based in</span>Lagos, Nigeria</div>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={submit}>
            <div className="form-row">
              <label><span>Name</span><input required name="name" autoComplete="name" /></label>
              <label><span>Email</span><input required type="email" name="email" autoComplete="email" /></label>
            </div>
            <div className="form-row">
              <label><span>Phone</span><input name="phone" autoComplete="tel" /></label>
              <label><span>Project type</span><select name="type" defaultValue=""><option value="" disabled>Select</option><option>Residential</option><option>Commercial</option><option>Interior</option><option>Visualization</option><option>Technical documentation</option></select></label>
            </div>
            <div className="form-row">
              <label><span>Location</span><input name="location" /></label>
              <label><span>Budget / range</span><input name="budget" /></label>
            </div>
            <label><span>Tell me about the project</span><textarea required name="message" rows="5" /></label>
            <button className="btn" type="submit">Prepare enquiry <span>↗</span></button>
            {sent && <p className="form-status">Your email application should now open with the project details prepared.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
