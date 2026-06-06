import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>StudyHub Academy</h1>
          <p>
            Learn Programming, Web Development and Build Real Projects.
          </p>

          <button>Explore Courses</button>
        </div>
      </section>

      {/* Features Section */}
      <div className="container">
        <h2>Why Choose Us?</h2>

        <div className="features">
          <div className="feature-card">
            <h3>Expert Teachers</h3>
            <p>Learn from experienced mentors.</p>
          </div>

          <div className="feature-card">
            <h3>Study Notes</h3>
            <p>Easy-to-understand PDFs and notes.</p>
          </div>

          <div className="feature-card">
            <h3>WhatsApp Support</h3>
            <p>Quick help and guidance.</p>
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <section className="courses-home">
        <h2>Popular Courses</h2>

        <div className="course-container">

          <div className="course-card">
            <img src="/html.jpg" alt="HTML" />
            <h3>HTML</h3>
            <p>Learn the structure of web pages.</p>
          </div>

          <div className="course-card">
            <img src="/css.jpg" alt="CSS" />
            <h3>CSS</h3>
            <p>Design beautiful and responsive websites.</p>
          </div>

          <div className="course-card">
            <img src="/javascript.jpg" alt="JavaScript" />
            <h3>JavaScript</h3>
            <p>Learn the language of the web.</p>
          </div>

          <div className="course-card">
            <img src="/react.jpg" alt="React" />
            <h3>React JS</h3>
            <p>Build modern and responsive websites.</p>
          </div>

          <div className="course-card">
            <img src="/mern.jpg" alt="MERN" />
            <h3>MERN Stack</h3>
            <p>MongoDB, Express, React and Node.js.</p>
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>Student Testimonials</h2>

        <div className="testimonial-box">
          <p>"StudyHub helped me learn MERN Stack easily."</p>
          <h4>- Rahul</h4>
        </div>

        <div className="testimonial-box">
          <p>"The notes and projects were very useful."</p>
          <h4>- Priya</h4>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;