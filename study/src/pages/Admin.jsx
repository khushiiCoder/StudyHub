import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Admin() {
  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Admin Dashboard</h1>

        <div className="admin-box">
          <h3>Add New Course</h3>

          <input type="text" placeholder="Course Name" />

          <textarea placeholder="Course Description"></textarea>

          <button>Add Course</button>

          <br /><br />

          <h3>Add Notes</h3>

          <input type="text" placeholder="Subject Name" />

          <input type="text" placeholder="Notes Link" />

          <button>Add Notes</button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Admin;