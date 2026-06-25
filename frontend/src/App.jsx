import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <div className="project-card">
        <h1>Attendance Management System</h1>

        <p>
          A full-stack web application that stores and manages daily student
          attendance records using MongoDB Atlas. Teachers can mark students as
          Present or Absent, view attendance status instantly, and reset daily
          attendance records.
        </p>

        <h3>Technologies Used</h3>

        <div className="tech-stack">
          <span>React</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB Atlas</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
        </div>

        <h3>Features</h3>

        <ul>
          <li>Store daily attendance in MongoDB Atlas</li>
          <li>Mark students as Present or Absent</li>
          <li>Real-time attendance updates</li>
          <li>Display present and absent counts</li>
          <li>Reset daily attendance records</li>
          <li>REST API using Express and Node.js</li>
        </ul>

        <a
          href="https://attendance-system-1kec-frontend-xn4x.onrender.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn"
        >
          View Live Project
        </a>
      </div>
    </div>
  );
}

export default App;