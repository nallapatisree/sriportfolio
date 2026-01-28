const Contact = () => {
  return (
    <section className="contact-section">
      <h2>Contact Me</h2>

      <form>
        <input type="text" placeholder="First Name" />
        <input type="text" placeholder="Last Name" />
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Mobile" />
        <textarea rows="4" placeholder="Write your message here"></textarea>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
};

export default Contact;
