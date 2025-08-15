import './Contact.css';

function Contact() {
  return (
    <div className="contact">
      <h1>Hi, do you have anything to say to us?</h1>
      <h3>You can use the form below to say Hi!</h3>

      <div className="form">
        <div>
          <label className="form-label">Your name</label>
          <input type="text" className="form-control" />
        </div>

        <div>
          <label className="form-label">Your email</label>
          <input type="text" className="form-control" />
        </div>

        <div>
          <label className="form-label">Your message</label>
          <textarea className="form-control" rows={3}></textarea>
        </div>

        <div className="controls">
          <button className="btn btn-outline-dark">Send message</button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
