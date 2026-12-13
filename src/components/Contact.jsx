import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copiedType, setCopiedType] = useState('');
  const [copyError, setCopyError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setCopyError('');
      window.setTimeout(() => setCopiedType(''), 2500);
    } catch (error) {
      setCopyError('Clipboard access is unavailable. Select and copy the contact detail instead.');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(formData.subject || 'Portfolio inquiry');
    const body = encodeURIComponent(`Hi Abdul Malik B J,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="content-width">
        <div className="contact-banner">
          <div className="contact-intro"><span className="section-label section-label-light">Let’s connect</span><h2>Have a project or opportunity in mind?</h2>
            <p>I’m happy to connect about AI/ML, software development, and early-career opportunities.</p>
            <a className="button button-light" href={`mailto:${personalInfo.email}`}><Mail size={17} />Start a conversation</a>
          </div>
          <div className="contact-direct">
            <a href={`mailto:${personalInfo.email}`}><Mail size={18} /><span><small>Email</small><strong>{personalInfo.email}</strong></span></a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /><span><small>LinkedIn</small><strong>Connect with Abdul</strong></span></a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"><Github size={18} /><span><small>GitHub</small><strong>Explore my work</strong></span></a>
            <span className="contact-location"><MapPin size={18} /><span><small>Location</small><strong>{personalInfo.location}</strong></span></span>
          </div>
        </div>
        <div className="contact-lower">
          <div className="contact-details">
            <h3>Prefer to reach out directly?</h3>
            <p>Use the contact details below, or send a note with the form.</p>
            <div className="copy-contact">
              <span><Mail size={17} />{personalInfo.email}</span>
              <button type="button" onClick={() => handleCopy(personalInfo.email, 'email')} aria-label="Copy email address">
                {copiedType === 'email' ? <Check size={17} /> : <Copy size={17} />}
              </button>
            </div>
            <div className="copy-contact">
              <a href={`tel:${personalInfo.phone}`}><Phone size={17} />{personalInfo.phone}</a>
              <button type="button" onClick={() => handleCopy(personalInfo.phone, 'phone')} aria-label="Copy phone number">
                {copiedType === 'phone' ? <Check size={17} /> : <Copy size={17} />}
              </button>
            </div>
            <p className="copy-feedback" aria-live="polite">{copyError || (copiedType ? 'Copied to clipboard.' : '')}</p>
          </div>
          <div className="contact-form-card">
            <h3>Send a message</h3><p>Your email app will open with your message ready to send.</p>
            {isSubmitted ? <div className="form-success" role="status"><Check size={20} />Your message has been prepared in your email app.</div> : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>Your name<input name="name" autoComplete="name" required value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} /></label>
                  <label>Your email<input name="email" type="email" autoComplete="email" required value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} /></label>
                </div>
                <label>Subject<input name="subject" required value={formData.subject} onChange={(event) => setFormData({ ...formData, subject: event.target.value })} /></label>
                <label>Message<textarea name="message" rows="4" required value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })} /></label>
                <button className="button button-primary" type="submit"><Send size={16} />Prepare email</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
