import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>🎓 StudyHub Academy</h2>

      <div>
        <Link to="/">Home</Link>{" "}
        <Link to="/courses">Courses</Link>{" "}
        <Link to="/notes">Notes</Link>{" "}
        <Link to="/contact">Contact</Link>{" "}
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;