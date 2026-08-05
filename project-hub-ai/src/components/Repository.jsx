import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "HOPSAFE – An Offline Bluetooth Emergency Alert Network",
    department: "CSE",
    year: "2023-2026",
    guide: "Ms. Y. Sahithi Reddy",
    students: [
      "G. Harshavardhan Reddy (23248-CS-026)",
      "S. Vignesh (23248-CS-030)",
      "K. Anjali (23248-CS-044)",
      "D. Varsha (23248-CS-058)",
      "S. Dhiraj Reddy (23248-CS-059)",
      "B. Sai Virath Amogh (23248-CS-061)",
    ],
    technology: "Android, Bluetooth, Offline Multi-Hop Communication",
    status: "Approved",
    abstract: `HOPSAFE is an Android-based emergency alert application designed to provide reliable communication in situations where internet or mobile networks are unavailable. In emergency conditions such as natural disasters, accidents, or unsafe environments, users often face difficulties in sending alerts or contacting others. This system addresses that problem by using Bluetooth technology to establish direct communication between nearby devices, thereby creating a local offline network without relying on external infrastructure.

The application provides a simple and user-friendly interface with a clearly visible SOS button that allows users to quickly send emergency alerts during critical situations. It includes predefined emergency categories such as medical emergencies, accidents, danger situations, and general help requests. Users can also enter custom messages for more detailed communication.

Once an alert is triggered, the message is transmitted along with the user's location details to nearby devices. These devices further forward the alert using a multi-hop communication mechanism, extending the communication range and increasing the probability of reaching someone who can respond.

The system is lightweight and efficient, ensuring smooth performance even on low-end devices. Overall, HOPSAFE provides a practical, efficient, and cost-effective solution for emergency communication in rural areas, disaster-prone regions, underground locations, and places with limited or unavailable network connectivity.`,
  },

  {
    id: 2,
    title: "EduLingo – An App for Translation and Education",
    department: "CSE",
    year: "2023-2026",
    guide: "S. Mamatha",
    students: [
      "R. Ashrith Kumar (23248-CS-003)",
      "P. Uday Kiran (23248-CS-041)",
      "V. Rahul (23248-CS-053)",
      "K. Varun (23248-CS-012)",
      "B. Harini (23248-CS-062)",
    ],
    technology: "Android, Google ML Kit, OCR, Artificial Intelligence",
    status: "Approved",
    abstract: `In today's globalized world, language barriers continue to hinder effective communication across different cultures and regions. While traditional translation tools exist, they often lack the intelligence and versatility needed for modern communication needs.

This project presents a comprehensive Language Translator App with AI-Powered Features, an Android application designed to provide seamless multilingual communication with advanced AI capabilities. The application goes beyond simple text translation by incorporating multiple translation modes, including chat translation, voice translation, and live camera-based translation using OCR technology.

The system leverages Google ML Kit for on-device machine learning, ensuring fast and reliable performance even in offline scenarios. Additionally, the application integrates powerful AI features, including an AI Chat Assistant, AI Summarizer for document processing, AI Content Scanner for detecting and humanizing AI-generated content, and an innovative AI Podcast Teacher.

The application aims to make communication, learning, and content understanding easier for users from different linguistic backgrounds through one intelligent and accessible platform.`,
  },

  {
    id: 3,
    title: "Price Comparison System Based on Electronics",
    department: "CSE",
    year: "2023-2026",
    guide: "Ms. M. Anusha",
    students: [
      "K. Ajay Kumar (23248-CS-038)",
      "K. Sai Keerthana (23248-CS-046)",
      "T. Pranathi (23248-CS-001)",
      "S. Manicharan Reddy (23248-CS-005)",
      "Md. Haroon (23248-CS-020)",
    ],
    technology: "Python, Flask, SerpAPI, Web Development",
    status: "Approved",
    abstract: `The Price Comparison System Based on Electronics is a web application that helps users compare prices of electronic products across multiple e-commerce platforms such as Amazon, Flipkart, Croma, and Reliance Digital. The system is developed using Python Flask and integrates SerpAPI to fetch real-time product data efficiently.

Users can search for products such as smartphones, laptops, and other electronics and instantly view price comparisons, availability, ratings, and key product details from different platforms in a single interface. This reduces the time and effort required to visit multiple websites and helps users find the best deals easily.

The system also provides filtering and sorting options, along with direct purchase links to the respective platforms. The application is designed to be simple, fast, and user-friendly, ensuring smooth navigation and quick access to information.

By offering accurate and up-to-date data, the system improves decision-making and promotes smart online shopping, making the entire process more efficient, convenient, and cost-effective.`,
  },

  {
    id: 4,
    title: "PawCare – A Digital Pet Adoption and Care Platform",
    department: "CSE",
    year: "2023-2026",
    guide: "Mrs. Y. Sampreethi",
    students: [
      "G. Harshitha (23248-CS-008)",
      "B. Neha (23248-CS-006)",
      "J. Sujan Nayak (23248-CS-023)",
      "L. Arun Kumar (23248-CS-035)",
      "E. Shashanth Kumar (23248-CS-034)",
    ],
    technology: "Flutter, Python Flask, Database, Mobile Development",
    status: "Approved",
    abstract: `PawCare is a mobile-based application developed to simplify and digitalize the pet adoption and pet care process by connecting adopters, pet lenders such as shelters or owners, and veterinarians on a single platform.

Traditional pet adoption systems often depend on manual communication, physical visits, and scattered information sources, making the process time-consuming, less transparent, and difficult to manage. Post-adoption care activities such as vaccination tracking, medical records, and timely reminders are also often handled manually.

The PawCare application offers a centralized and user-friendly digital solution. Users can register securely as adopters or lenders, manage pet profiles, browse available pets, send and review adoption requests, and communicate through an integrated chat system. The application also supports pet healthcare by storing vaccination details, displaying veterinary care information, sending reminders and notifications, and providing pet care tips.

The application uses Flutter for the mobile frontend, while the backend can be implemented using Python Flask or similar web services. Secure database management is used to store user details, pet information, adoption requests, notifications, and health records.

Overall, PawCare improves adoption efficiency, enhances transparency, promotes responsible pet ownership, and creates a better digital experience for adopters, lenders, veterinarians, and pets.`,
  },

  {
    id: 5,
    title: "AI Based Skill-to-Career Mapper",
    department: "CSE",
    year: "2023-2026",
    guide: "Mr. G. Harish",
    students: [
      "B. Bindu (23248-CS-065)",
      "K. Sneha Priya (23248-CS-024)",
      "Zeeshan Ali (23248-CS-003)",
      "B. Ramreddy (23248-CS-056)",
      "V. Nagendra (23248-CS-057)",
    ],
    technology: "Python, Flask, Scikit-learn, Machine Learning",
    status: "Approved",
    abstract: `The AI-Based Skill-to-Career Mapper is an intelligent system designed to help students, job seekers, and professionals identify suitable career paths based on their existing skills.

With rapidly changing industry demands, individuals often struggle to understand which careers align with their abilities and what additional skills are required for professional growth. This system uses Artificial Intelligence and Machine Learning techniques to analyze user-provided technical and soft skills and match them with relevant career opportunities using a skill-career dataset.

The system recommends appropriate career roles and performs skill-gap analysis by identifying missing skills required for the suggested careers. It also generates a personalized learning roadmap containing recommended skills and guidance for improvement.

Implemented as a web-based application using Python, Flask, and Scikit-learn, the platform provides data-driven career guidance, supports informed decision-making, and enhances employability through continuous skill development.

Ultimately, the system bridges the gap between academic preparation and industry expectations, empowering users to navigate their career paths with greater clarity and confidence.`,
  },

  {
    id: 6,
    title: "Smart Canteen Pre-Ordering and Queue Management App",
    department: "CSE",
    year: "2023-2026",
    guide: "B. Anilkumar",
    students: [
      "Narvaiya Rupesh (23248-CS-042)",
      "Eturi Abhinav (23248-CS-066)",
      "A. Sree Vaishnavi (23248-CS-014)",
      "Munavath Nandini (23248-CS-022)",
      "Barik Sai Surya (23248-CS-004)",
      "J. Preetham (23248-CS-013)",
    ],
    technology: "Web or Mobile Application, Database, Admin Dashboard",
    status: "Approved",
    abstract: `Long waiting queues and inefficient food management are common problems in college canteens, especially during short break periods. Traditional manual ordering systems lead to time wastage, overcrowding, delayed service, and inaccurate estimation of food demand, often resulting in food wastage.

To overcome these challenges, this project proposes a Smart Canteen Pre-Order and Queue Management System that enables students to place food orders digitally in advance through a web or mobile-based application.

The system allows students to view a digital menu, select food items, choose a preferred pickup time, and place orders before arriving at the canteen. A centralized admin dashboard enables canteen staff to manage menus, monitor real-time orders, update order status, and generate sales reports.

By receiving orders before peak hours, the canteen can optimize food preparation, reduce waiting time, control overcrowding, and improve overall service efficiency. The system provides a faster, more organized, and convenient canteen experience for both students and staff.`,
  },
];

function Repository() {
  const [searchText, setSearchText] = useState("");
  const [department, setDepartment] = useState("All");
  const [year, setYear] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const searchValue = searchText.toLowerCase().trim();

    return projects.filter((project) => {
      const searchableContent = [
        project.title,
        project.department,
        project.year,
        project.guide,
        project.technology,
        project.abstract,
        ...project.students,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableContent.includes(searchValue);

      const matchesDepartment =
        department === "All" || project.department === department;

      const matchesYear = year === "All" || project.year === year;

      return matchesSearch && matchesDepartment && matchesYear;
    });
  }, [searchText, department, year]);

  const exactProjectExists = projects.some(
    (project) =>
      searchText.trim() !== "" &&
      project.title.toLowerCase() === searchText.trim().toLowerCase()
  );

  return (
    <div className="repository-page">
      <nav className="navbar repository-navbar">
        <h2>Project Hub AI</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/repository">Repository</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <main className="repository-container">
        <section className="repository-header">
          <p className="section-label">
            TKR COLLEGE OF ENGINEERING &amp; TECHNOLOGY
          </p>

          <h1>Check a Project Before Selecting Your Topic</h1>

          <p>
            Search previous college projects to verify whether a project was
            already completed by senior students. If it exists, select another
            innovative project topic.
          </p>
        </section>

        <section className="search-panel">
          <input
            type="text"
            placeholder="Search title, student, roll number, guide or abstract..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />

          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            <option value="All">All Departments</option>
            <option value="CSE">CSE</option>
          </select>

          <select
            value={year}
            onChange={(event) => setYear(event.target.value)}
          >
            <option value="All">All Batches</option>
            <option value="2023-2026">2023-2026</option>
          </select>
        </section>

        {searchText.trim() !== "" && (
          <div
            className={
              exactProjectExists
                ? "duplicate-message duplicate-found"
                : "duplicate-message duplicate-clear"
            }
          >
            {exactProjectExists
              ? "This exact project title already exists. Please select another project topic."
              : "No exact title match was found. Review the similar results below."}
          </div>
        )}

        <section className="repository-results">
          <div className="results-heading">
            <h2>Senior Projects</h2>
            <span>{filteredProjects.length} projects found</span>
          </div>

          <div className="repository-grid">
            {filteredProjects.map((project) => (
              <article className="repository-card" key={project.id}>
                <div className="repository-card-top">
                  <span>{project.department}</span>
                  <span>{project.year}</span>
                </div>

                <h3>{project.title}</h3>

                <p>
                  <strong>Project Guide:</strong> {project.guide}
                </p>

                <div className="technology-box">
                  <strong>Technologies</strong>
                  <span>{project.technology}</span>
                </div>

                <button
                  type="button"
                  className="view-project-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  View Details
                </button>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="empty-results">
              <h3>No matching project found</h3>
              <p>
                Try another title, student name, guide name, technology or
                abstract keyword.
              </p>
            </div>
          )}
        </section>
      </main>

      {selectedProject && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            background: "rgba(0, 0, 0, 0.78)",
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            style={{
              width: "min(760px, 100%)",
              maxHeight: "88vh",
              overflowY: "auto",
              padding: "30px",
              borderRadius: "18px",
              color: "#ffffff",
              background: "#1e293b",
              boxShadow: "0 25px 70px rgba(0, 0, 0, 0.55)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              style={{
                float: "right",
                border: "none",
                background: "transparent",
                color: "#ffffff",
                fontSize: "30px",
                cursor: "pointer",
              }}
            >
              ×
            </button>

            <p className="section-label">Project Details</p>

            <h2 style={{ margin: "10px 40px 22px 0" }}>
              {selectedProject.title}
            </h2>

            <div style={{ lineHeight: "1.9" }}>
              <p>
                <strong>Department:</strong> {selectedProject.department}
              </p>

              <p>
                <strong>Batch:</strong> {selectedProject.year}
              </p>

              <p>
                <strong>Guide:</strong> {selectedProject.guide}
              </p>

              <p>
                <strong>Status:</strong> {selectedProject.status}
              </p>
            </div>

            <div
              style={{
                marginTop: "24px",
                padding: "20px",
                borderRadius: "14px",
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <h3
                style={{
                  marginBottom: "12px",
                  color: "#38bdf8",
                }}
              >
                Project Abstract
              </h3>

              <p
                style={{
                  color: "#cbd5e1",
                  lineHeight: "1.8",
                  whiteSpace: "pre-line",
                  textAlign: "justify",
                }}
              >
                {selectedProject.abstract || "Abstract is not available."}
              </p>
            </div>

            <h3 style={{ margin: "25px 0 12px" }}>Student Team</h3>

            <ul style={{ paddingLeft: "22px", lineHeight: "1.9" }}>
              {selectedProject.students.map((student) => (
                <li key={student}>{student}</li>
              ))}
            </ul>

            <div
              style={{
                marginTop: "20px",
                padding: "15px",
                borderRadius: "10px",
                background: "rgba(15, 23, 42, 0.65)",
              }}
            >
              <strong style={{ color: "#38bdf8" }}>Technologies:</strong>

              <p
                style={{
                  marginTop: "8px",
                  color: "#cbd5e1",
                  lineHeight: "1.6",
                }}
              >
                {selectedProject.technology}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Repository;