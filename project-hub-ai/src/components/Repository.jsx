import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "HOPSAFE - Emergency Alert Application",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Android, Bluetooth, Offline Communication, Multi-Hop Communication",
    abstract:
      "HOPSAFE is an Android-based emergency alert application designed to provide reliable communication in situations where internet or mobile networks are unavailable. In emergency conditions such as natural disasters, accidents, or unsafe environments, users often face difficulties in sending alerts or contacting others. This system addresses that problem by using Bluetooth technology to establish direct communication between nearby devices, thereby creating a local offline network without relying on external infrastructure. The application provides a simple and user-friendly interface with a clearly visible SOS button that allows users to quickly send emergency alerts during critical situations. It includes predefined emergency categories such as medical emergencies, accidents, danger situations, and general help requests, which help in conveying the type of emergency effectively. In addition to this, users are also given the option to enter custom messages, enabling more detailed communication when required. Once an alert is triggered, the message is transmitted along with the user's location details to nearby devices. These devices further forward the alert using a multi-hop communication mechanism, which significantly extends the communication range and increases the probability of reaching someone who can respond. This feature is especially useful in crowded environments or disaster-affected areas where traditional networks fail. The system is designed to be lightweight and efficient, ensuring smooth performance even on low-end devices. It requires minimal setup and can be easily used by individuals without technical knowledge. The quick response mechanism makes it highly suitable for real-time emergency usage. Overall, HOPSAFE provides a practical, efficient, and cost-effective solution for emergency communication in offline environments. It is particularly useful in rural areas, disaster-prone regions, underground locations, and places where network connectivity is limited or completely unavailable, thereby enhancing safety and response time in critical situations.",
    guide: "Faculty Guide",
    students: "Student Team",
  },

  {
    id: 2,
    title: "Language Translator App with AI-Powered Features",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Android, Artificial Intelligence, OCR, Google ML Kit, Camera Translation",
    abstract:
      "In today's globalized world, language barriers continue to hinder effective communication across different cultures and regions. While traditional translation tools exist, they often lack the intelligence and versatility needed for modern communication needs. This project presents a comprehensive Language Translator App with AI-Powered Features, an Android application designed to provide seamless multilingual communication with advanced AI capabilities. The application goes beyond simple text translation by incorporating multiple translation modes including chat translation, voice translation, and live camera-based translation using OCR technology. The system leverages Google ML Kit for on-device machine learning, ensuring fast and reliable performance even in offline scenarios. Additionally, the app integrates powerful AI features including an AI Chat Assistant, AI Summarizer for document processing, AI Content Scanner for detecting and humanizing AI-generated content, and an innovative AI Podcast Teacher. Additional explanatory text ensures proper page flow and document weight for academic evaluation. This ensures that the context of the project is fully established before diving into technical details.",
    guide: "Faculty Guide",
    students: "Student Team",
  },

  {
    id: 3,
    title: "Price Comparison System Based on Electronics",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Python Flask, SerpAPI, Web Application, E-Commerce Price Comparison",
    abstract:
      "The Price Comparison System Based on Electronics is a web application that helps users compare prices of electronic products across multiple e-commerce platforms such as Amazon, Flipkart, Croma, and Reliance Digital. The system is developed using Python Flask and integrates SerpAPI to fetch real-time product data efficiently. Users can search for products like smartphones, laptops, and other electronics, and instantly view price comparisons, availability, ratings, and key product details from different platforms in a single interface. This reduces the time and effort required to visit multiple websites and helps users find the best deals easily. Additionally, the system provides filtering and sorting options, along with direct purchase links to respective platforms, improving user convenience. The application is designed to be simple, fast, and user-friendly, ensuring smooth navigation and quick access to information. By offering accurate and up-to-date data, the system enhances decision-making and promotes smart online shopping, making the entire process more efficient, convenient, and cost-effective.",
    guide: "Faculty Guide",
    students: "Student Team",
  },

  {
    id: 4,
    title: "PawCare - Pet Adoption and Pet Care Management System",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Flutter, Python Flask, API, Database, Mobile Application",
    abstract:
      "PawCare is a mobile-based application developed to simplify and digitalize the pet adoption and pet-care process by connecting adopters, pet lenders or shelters, and veterinarians on a single platform. In traditional pet adoption systems, users often depend on manual communication, physical visits, and scattered information sources, which make the process time-consuming, less transparent, and difficult to manage. In addition, post-adoption pet care such as vaccination tracking, medical records, and timely reminders is often handled manually, which can lead to missed healthcare activities and poor pet well-being. The PawCare application is designed to solve these issues by offering a centralized and user-friendly digital solution. The system allows users to register securely as adopters or lenders, manage pet profiles, browse available pets, send and review adoption requests, and communicate through an integrated chat system. It also supports pet healthcare by allowing users to store vaccination details, view veterinary care information, receive reminders and notifications, and access pet-care tips for responsible ownership. The application is developed using Flutter for the mobile frontend, which provides a modern and responsive user interface, while the backend can be integrated using Python Flask or similar web services for data handling and API communication. The system uses secure database management to store user details, pet information, adoption requests, notifications, and health records. By combining adoption services, pet management, veterinary support, and educational content, PawCare reduces manual effort, improves adoption efficiency, enhances transparency, and promotes responsible pet care. Overall, PawCare serves as a practical and innovative digital solution for modern pet adoption and pet welfare management. It improves the connection between adopters, lenders, and veterinarians while ensuring that pets receive proper care before and after adoption. This project demonstrates how mobile application technology can be effectively used to support animal welfare, simplify adoption workflows, and create a better experience for all users involved.",
    guide: "Faculty Guide",
    students: "Student Team",
  },

  {
    id: 5,
    title: "AI-Based Skill-to-Career Mapper",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Artificial Intelligence, Machine Learning, Python, Flask, Scikit-learn",
    abstract:
      "The AI-Based Skill-to-Career Mapper is an intelligent system designed to help students, job seekers, and professionals identify suitable career paths based on their existing skills. With rapidly changing industry demands, individuals often struggle to understand which careers align with their abilities and what skills are required for professional growth. This system uses Artificial Intelligence and Machine Learning techniques to analyze user-provided technical and soft skills and match them with relevant career opportunities using a skill-career dataset. The system not only recommends appropriate career roles but also performs skill gap analysis by identifying missing skills required for the suggested careers. It further generates a personalized learning roadmap, including recommended skills and guidance for improvement. Implemented as a web-based application using Python, Flask, and Scikit-learn, the platform provides data-driven career guidance, supports informed decision-making, and enhances employability through continuous skill development. Ultimately, this system bridges the gap between academic preparation and industry expectations, empowering users to navigate their career paths with data-driven clarity and confidence.",
    guide: "Faculty Guide",
    students: "Student Team",
  },

  {
    id: 6,
    title: "Smart Canteen Pre-Order and Queue Management System",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Web Application, Mobile Application, Digital Ordering, Queue Management",
    abstract:
      "Long waiting queues and inefficient food management are common problems in college canteens, especially during short break periods. The traditional manual ordering system leads to time wastage for students, overcrowding, delayed service, and inaccurate estimation of food demand, often resulting in food wastage. To overcome these challenges, this project proposes a Smart Canteen Pre-Order and Queue Management System that enables students to place food orders digitally in advance through a web or mobile-based application. The proposed system allows students to view a digital menu, select food items, choose a preferred pickup time, and place orders before arriving at the canteen. A centralized admin dashboard enables canteen staff to manage menus, monitor real-time orders, update order status, and generate sales reports. By receiving orders prior to peak hours, the canteen can optimize food preparation, reduce waiting time, and improve overall service efficiently.",
    guide: "Faculty Guide",
    students: "Student Team",
  },

  {
    id: 7,
    title: "AI Proctoring System - A Website for Online Examination",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Artificial Intelligence, Computer Vision, Webcam Monitoring, Web Application",
    abstract:
      "The AI Exam Proctoring System is a modern and intelligent solution developed to address the challenges associated with conducting secure and fair online examinations. With the increasing adoption of digital learning platforms, educational institutions are facing significant difficulties in ensuring academic integrity during remote assessments. Traditional examination methods rely heavily on physical invigilation, which is not feasible in an online environment. As a result, there is a growing need for an automated system that can effectively monitor students during examinations without requiring human supervision. This project utilizes concepts from Artificial Intelligence and Computer Vision to continuously monitor the behavior of candidates through a webcam. The system is capable of detecting suspicious activities such as the presence of multiple individuals in front of the camera, absence of the candidate from the screen, and unusual movements that may indicate malpractice. When such activities are detected, the system generates alerts in real time and records them for further analysis by the administrator. The system provides a user-friendly interface that allows students to attend examinations conveniently while enabling administrators to monitor multiple candidates efficiently. By reducing human effort and improving detection accuracy, the AI Exam Proctoring System enhances the credibility and reliability of online examinations. The solution is scalable, cost-effective, and suitable for modern educational environments.",
    guide: "M. Pavani, Assistant Professor",
    students:
      "S. Shashank Kumar (23248-CS-031), V. Navadeep (23248-CS-017), S. Anil (23248-CS-016), K. Vennela (23248-CS-051), M. Mounika (23248-CS-033)",
  },

  {
    id: 8,
    title:
      "Automatic Personal Expense Tracker with Investment Guidance and Tax Estimation",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Mobile Application, Expense Analytics, Investment Guidance, Tax Estimation",
    abstract:
      "Managing personal finances has become challenging due to the increasing use of digital payment methods and the growing complexity of financial planning. Many individuals find it difficult to track their daily expenses, plan investments, and estimate taxes accurately because existing solutions either require manual effort or provide limited insights. This project presents an Automatic Personal Expense Tracker with Investment Guidance and Tax Estimation, a mobile application designed to simplify personal finance management through automation and intelligent analysis. The application automatically detects financial transactions by analysing transaction alerts generated on the user's mobile device, eliminating the need for manual expense entry. These transactions are processed and categorized to provide users with a clear understanding of their spending patterns. The system analyses historical expense data to generate meaningful insights such as spending trends and expense summaries, helping users make better financial decisions. In addition to expense tracking, the application offers investment guidance based on the user's financial behaviour, capacity, and risk preference. Rather than executing investments directly, the system provides advisory-level suggestions to support safe and informed investment planning. The application also includes a tax estimation module that calculates the user's potential tax liability by considering income details and applicable tax rules. It allows users to compare tax regimes and identify possible tax-saving opportunities. Security and privacy are prioritized by avoiding direct bank credential access and handling sensitive data responsibly. Overall, the proposed system aims to provide a user-friendly and reliable solution for automatic expense tracking, investment guidance, and tax estimation, thereby improving financial awareness and promoting better long-term financial well-being.",
    guide: "K. S. Anjana, Assistant Professor",
    students:
      "Barutulasi Ram (23248-CS-009), Adiba (23248-CS-047), Gudise Sainath (23248-CS-018), Pochamaina Sai Charan (23248-CS-019), Shaik Meharaj Unnisa (23248-CS-007)",
  },

  {
    id: 9,
    title:
      "Eat2Fit - Intelligent Diet, Health & Fitness Management System",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Kotlin, Jetpack Compose, Room Database, AlarmManager, Groq AI API",
    abstract:
      "Health awareness has grown significantly in recent years as lifestyle diseases such as obesity, diabetes, high blood pressure, and nutrient deficiency continue to rise. Due to busy routines, most individuals fail to track their diet, maintain nutritional balance, and follow consistent eating patterns. Traditional health-tracking approaches, such as manual journaling, are time-consuming, error-prone, and lack personalization. Modern fitness applications exist, but many depend heavily on internet connectivity, offer limited personalization, or lack integrated tools such as grocery tracking, reminders, or AI-based recommendations. Eat2Fit is an Android application developed using Kotlin, Jetpack Compose, Room Database, AlarmManager, and an AI-powered Groq API to provide a holistic diet and wellness management solution. The system helps users track daily meals and calories, create personalized diet plans, set reminders for meals and routines, maintain grocery and inventory items, receive AI-generated suggestions for healthy eating, monitor progress through charts and summaries, and store data offline using Room DB. The architecture is modular, scalable, and user-friendly, ensuring both technical efficiency and practical usability. The integration of AI further enhances the intelligence of the system by generating context-aware diet suggestions based on user profiles and goals. The application demonstrates strong potential as an all-in-one health and wellness tool that integrates modern mobile technologies with intelligent features, making health tracking more accessible, efficient, and personalized.",
    guide: "K. Swapna, Assistant Professor",
    students:
      "T. Sidharth (23248-CS-025), N. Harshavardhan (23248-CS-028), Md. Sulaiman (23248-CS-037), V. Shivaram (23248-CS-043), Ch. Sri Chandana (23248-CS-054), A. Rithika (23248-CS-064)",
  },

  {
    id: 10,
    title:
      "AI Powered Personalized Health Tips According to Weather and Seasonal Intelligence",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Android, AI, OpenWeatherMap REST API, SQLite, SharedPreferences, Rule-Based Expert System",
    abstract:
      "In today's fast-paced world, mobile health applications have become essential tools for personal wellness. However, the vast majority of existing applications operate on static, one-size-fits-all algorithms that fail to account for a user's unique medical profile in relation to their dynamic physical environment. Furthermore, many of these systems rely heavily on cloud-based computation, exposing sensitive biometric data to potential privacy risks. This project presents an AI-Powered Personalized Daily Health Advisor, a comprehensive, context-aware Android application designed to provide highly secure, adaptive, and intelligent lifestyle recommendations. The proposed system shifts the paradigm from generic fitness tracking to proactive, preventative healthcare. It simultaneously analyses internal physiological data such as Body Mass Index and chronic conditions like Asthma and Hypertension together with real-time external environmental factors, including temperature and weather conditions fetched through the OpenWeatherMap REST API. At the core of the application is a custom-built rule-based expert system that cross-references these multiple data points and dynamically generates hyper-personalized daily routines, including customized diet plans, automated hydration tracking, weather-adaptive fitness advice, and critical medical safety alerts. To guarantee user-data privacy and robust offline reliability, the application uses an edge-computing architecture. Sensitive credentials and medical flags are stored securely on the local device using SQLite databases and Android SharedPreferences, while the AI inference logic executes locally without transmitting health records to a remote server. The project transforms the smartphone into an intelligent, secure, and proactive virtual health companion.",
    guide: "Ms. L. Shamini, Assistant Professor",
    students:
      "G. Akshay (23248-CS-060), G. Shiva Kumar (23248-CS-029), A. Srivardhini (23248-CS-039), T. Yashwanth (23248-CS-027), K. Venu Madhav (23248-CS-032), K. Swathi (23248-CS-049)",
  },

  {
    id: 11,
    title: "Skin Cancer Detection",
    department: "Computer Science",
    year: "2023-2026",
    technology:
      "Artificial Intelligence, Deep Learning, Convolutional Neural Network, Image Processing",
    abstract:
      "Skin cancer is one of the most common and potentially life-threatening diseases worldwide, where early detection plays a crucial role in successful treatment. This project presents an intelligent skin cancer detection system that uses image processing and deep learning techniques to classify skin lesions as benign or malignant. The system is designed to assist users by providing a quick and preliminary analysis of skin conditions through uploaded images or real-time camera input. A Convolutional Neural Network model is trained on a dataset of labelled skin lesion images to automatically extract features and accurately classify them. The system also includes validation mechanisms to detect invalid inputs such as non-skin images, animals or objects, and unclear images, ensuring reliable predictions. When such images are detected, appropriate messages such as Invalid Image or Unclear Image are displayed. In addition to classification, the system provides basic health suggestions, including recommended food intake and foods to avoid, based on the prediction result. This enhances user awareness and promotes preventive care. The proposed solution aims to offer an accessible, efficient, and user-friendly tool that can support early diagnosis and reduce the risks associated with delayed detection of skin cancer.",
    guide: "Ms. M. Pavani, Assistant Professor",
    students:
      "D. Praneetha (23248-CS-102), U. Teja Sri (23248-CS-073), M. Nandishwar (23248-CS-121), K. Manjunath (23248-CS-090), Mohammed Rehan (23248-CS-092)",
  },
];

function Repository() {
  const [searchText, setSearchText] = useState("");
  const [department, setDepartment] = useState("All");
  const [year, setYear] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const searchValue = searchText.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        project.title.toLowerCase().includes(searchValue) ||
        project.technology.toLowerCase().includes(searchValue);

      const matchesDepartment =
        department === "All" ||
        project.department === department;

      const matchesYear =
        year === "All" ||
        project.year === year;

      return matchesSearch && matchesDepartment && matchesYear;
    });
  }, [searchText, department, year]);

  const exactDuplicate = projects.some(
    (project) =>
      searchText.trim() &&
      project.title.toLowerCase() ===
        searchText.trim().toLowerCase()
  );

  return (
    <div className="repository-page">
      <nav className="navbar">
        <NavLink to="/" className="logo">
          Project Hub AI
        </NavLink>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/repository">Repository</NavLink>
          <NavLink to="/login">Login</NavLink>
        </div>
      </nav>

      <main className="repository-container">
        <section className="repository-header">
          <p className="section-label">
            Academic Project Repository
          </p>

          <h1>Explore Previous Student Projects</h1>

          <p>
            Search previous projects by title, department,
            year, or technology and check whether a similar
            project already exists.
          </p>
        </section>

        <section className="search-panel">
          <input
            type="text"
            placeholder="Search project title or technology"
            value={searchText}
            onChange={(event) =>
              setSearchText(event.target.value)
            }
          />

          <select
            value={department}
            onChange={(event) =>
              setDepartment(event.target.value)
            }
          >
            <option value="All">
              All Departments
            </option>

            <option value="Computer Science">
              Computer Science
            </option>
          </select>

          <select
            value={year}
            onChange={(event) =>
              setYear(event.target.value)
            }
          >
            <option value="All">
              All Years
            </option>

            <option value="2023-2026">
              2023-2026
            </option>
          </select>
        </section>

        {searchText.trim() && (
          <div
            className={`duplicate-message ${
              exactDuplicate
                ? "duplicate-found"
                : "duplicate-clear"
            }`}
          >
            {exactDuplicate
              ? "A project with this exact title already exists."
              : "No exact duplicate project title was found."}
          </div>
        )}

        <div className="results-heading">
          <h2>Project Results</h2>

          <span>
            {filteredProjects.length} project
            {filteredProjects.length !== 1 ? "s" : ""} found
          </span>
        </div>

        {filteredProjects.length > 0 ? (
          <section className="repository-grid">
            {filteredProjects.map((project) => (
              <article
                className="repository-card"
                key={project.id}
              >
                <div className="repository-card-top">
                  <span>
                    {project.department}
                  </span>

                  <span>
                    {project.year}
                  </span>
                </div>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.abstract.length > 180
                    ? `${project.abstract.substring(
                        0,
                        180
                      )}...`
                    : project.abstract}
                </p>

                <div className="technology-box">
                  <strong>
                    Technologies Used
                  </strong>

                  <span>
                    {project.technology}
                  </span>
                </div>

                <button
                  type="button"
                  className="view-project-btn"
                  onClick={() =>
                    setSelectedProject(project)
                  }
                >
                  View Project Details
                </button>
              </article>
            ))}
          </section>
        ) : (
          <div className="empty-results">
            <h3>No projects found</h3>

            <p>
              Try changing your search text or filters.
            </p>
          </div>
        )}
      </main>

      {selectedProject && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            display: "grid",
            placeItems: "center",
            padding: "24px",
            background: "rgba(0,0,0,0.72)",
          }}
          onClick={() =>
            setSelectedProject(null)
          }
        >
          <div
            style={{
              width: "min(750px, 100%)",
              maxHeight: "85vh",
              overflowY: "auto",
              padding: "32px",
              borderRadius: "18px",
              background: "#1e293b",
              border:
                "1px solid rgba(255,255,255,0.15)",
              boxShadow:
                "0 25px 70px rgba(0,0,0,0.45)",
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <h2
              style={{
                marginBottom: "18px",
              }}
            >
              {selectedProject.title}
            </h2>

            <h3
              style={{
                color: "#38bdf8",
                marginBottom: "10px",
              }}
            >
              Abstract
            </h3>

            <p
              style={{
                marginBottom: "22px",
                color: "#cbd5e1",
                lineHeight: "1.8",
                textAlign: "justify",
              }}
            >
              {selectedProject.abstract}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {selectedProject.department}
            </p>

            <p>
              <strong>Academic Year:</strong>{" "}
              {selectedProject.year}
            </p>

            <p>
              <strong>Technology:</strong>{" "}
              {selectedProject.technology}
            </p>

            <p>
              <strong>Project Guide:</strong>{" "}
              {selectedProject.guide}
            </p>

            <p>
              <strong>Students:</strong>{" "}
              {selectedProject.students}
            </p>

            <button
              type="button"
              onClick={() =>
                setSelectedProject(null)
              }
              style={{
                width: "100%",
                marginTop: "24px",
                padding: "13px",
                border: "none",
                borderRadius: "10px",
                background: "#38bdf8",
                color: "#ffffff",
                fontWeight: "700",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Repository;