import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Notes() {
  const notes = [
    {
      title: "🌐 HTML Notes",
      file: "/notes/html notes.pdf",
    },
    {
      title: "🎨 CSS Notes",
      file: "/notes/css notes.pdf",
    },
    {
      title: "⚡ JavaScript Notes",
      file: "/notes/javascript notes.pdf",
    },
    {
      title: "⚛️ React JS Notes",
      file: "/notes/REACT notes.pdf",
    },
    {
      title: "🚀 MERN Stack Notes",
      file: "/notes/MONGODB Notes.pdf",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>📚 Study Notes</h1>

        <div className="notes-container">
          {notes.map((note, index) => (
            <div className="note-card" key={index}>
              <h3>{note.title}</h3>

              <a
                href={note.file}
                target="_blank"
                rel="noreferrer"
              >
                <button>View Notes</button>
              </a>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Notes;