function CourseCard({ title, description, image }) {
  const enrollNow = () => {
    window.open(
      "https://wa.me/919999999999",
      "_blank"
    );
  };

  return (
    <div className="course-card">

      <img
        src={image}
        alt={title}
        className="course-image"
      />

      <h2>{title}</h2>

      <p>{description}</p>

      <button onClick={enrollNow}>
        Enroll Now
      </button>

    </div>
  );
}

export default CourseCard;