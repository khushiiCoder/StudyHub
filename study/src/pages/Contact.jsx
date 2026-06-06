import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <h1>Contact Us</h1>

      <input type="text" placeholder="Enter Name" />
      <br /><br />

      <input type="email" placeholder="Enter Email" />
      <br /><br />

      <textarea placeholder="Enter Message"></textarea>
      <br /><br />

      <button>Send Message</button>

      <Footer />
    </>
  );
}

export default Contact;