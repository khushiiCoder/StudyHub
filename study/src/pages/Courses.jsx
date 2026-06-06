import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CourseCard from "../components/CourseCard";

import html from "../assets/html.jpg";
import css from "../assets/css.jpg";
import javascript from "../assets/javascript.jpg";
import react from "../assets/react.jpg";
import mern from "../assets/mern.jpg";

function Courses() {
  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Our Courses</h1>

        <div className="course-container">

          <CourseCard
            title="HTML"
            description="Learn Web Page Structure"
            image={html}
          />

          <CourseCard
            title="CSS"
            description="Learn Website Styling"
            image={css}
          />

          <CourseCard
            title="JavaScript"
            description="Master JavaScript Programming"
            image={javascript}
          />

          <CourseCard
            title="React JS"
            description="Modern Frontend Development"
            image={react}
          />

          <CourseCard
            title="MERN Stack"
            description="Full Stack Development"
            image={mern}
          />

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Courses;