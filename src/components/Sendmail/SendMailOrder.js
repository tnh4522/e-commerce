import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';

export const SendMailOrder = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_4bzeg5e', 'template_ulcz6dg', form.current, '2QVLowuJSd6aP7lpj')
      .then((result) => {
          alert('Order inquiry sent successfully!');
          console.log(result.text);
      }, (error) => {
          console.error(error.text);
      });
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="p-3">
      <div className="mb-3">
        <label className="form-label fw-semibold">Full Name</label>
        <input type="text" name="user_name" className="form-control" placeholder="Enter your full name" required />
      </div>
      <div className="mb-3">
        <label className="form-label fw-semibold">Email Address</label>
        <input type="email" name="user_email" className="form-control" placeholder="name@example.com" required />
      </div>
      <div className="mb-3">
        <label className="form-label fw-semibold">Message</label>
        <textarea name="message" className="form-control" rows="3" placeholder="Enter your order inquiry or support request..." required />
      </div>
      <button type="submit" className="btn btn-primary">Send Message</button>
    </form>
  );
};
