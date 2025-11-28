// pages/college.js
import Head from "next/head";

export async function getStaticProps() {
  // Hardcoded data to demonstrate Static Site Generation (SSG)
  const college = {
    name: "ABC Institute of Technology",
    tagline: "Empowering Innovation, Inspiring Excellence.",
    description:
      "ABC Institute of Technology is a premier engineering college offering undergraduate and postgraduate programs in various disciplines. Our mission is to provide quality education, foster research, and build leaders for the future.",
    establishedYear: 1998,
    location: "Hyderabad, Telangana, India",
    accreditation: "AICTE Approved & NAAC Accredited",
    departments: [
      {
        name: "Computer Science and Engineering",
        short: "CSE",
        about:
          "Focuses on software development, algorithms, data structures, AI, and more.",
      },
      {
        name: "Electronics and Communication Engineering",
        short: "ECE",
        about:
          "Specializes in communication systems, VLSI design, embedded systems, and signal processing.",
      },
      {
        name: "Mechanical Engineering",
        short: "ME",
        about:
          "Covers design, manufacturing, thermal engineering, and industrial systems.",
      },
    ],
    contact: {
      phone: "+91-98765 43210",
      email: "info@abcit.ac.in",
      website: "https://www.abcit.ac.in",
      address:
        "ABC Institute of Technology, Tech Park Road, Hyderabad, Telangana, India",
    },
  };

  return {
    props: {
      college,
    },
    // static only; no revalidate
  };
}

export default function CollegePage({ college }) {
  return (
    <>
      <Head>
        <title>{college.name} | College Information</title>
        <meta name="description" content={college.tagline} />
      </Head>

      <main
        style={{
          minHeight: "100vh",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          background: "#f3f4f6",
          padding: "2rem",
        }}
      >
        <section
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            background: "#ffffff",
            borderRadius: "16px",
            padding: "2rem",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
          }}
        >
          {/* Header / Hero */}
          <header style={{ marginBottom: "1.5rem" }}>
            <h1
              style={{
                fontSize: "2.2rem",
                marginBottom: "0.25rem",
              }}
            >
              {college.name}
            </h1>
            <p
              style={{
                fontSize: "1rem",
                color: "#4b5563",
              }}
            >
              {college.tagline}
            </p>
          </header>

          {/* Basic Info / Stats */}
          <section
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            <div style={cardStyle}>
              <div style={cardLabelStyle}>Established</div>
              <div style={cardValueStyle}>{college.establishedYear}</div>
            </div>
            <div style={cardStyle}>
              <div style={cardLabelStyle}>Location</div>
              <div style={cardValueStyle}>{college.location}</div>
            </div>
            <div style={cardStyle}>
              <div style={cardLabelStyle}>Accreditation</div>
              <div style={cardValueStyle}>{college.accreditation}</div>
            </div>
          </section>

          {/* About */}
          <section style={{ marginBottom: "2rem" }}>
            <h2 style={sectionTitleStyle}>About the College</h2>
            <p
              style={{
                lineHeight: 1.6,
                color: "#374151",
              }}
            >
              {college.description}
            </p>
          </section>

          {/* Departments */}
          <section style={{ marginBottom: "2rem" }}>
            <h2 style={sectionTitleStyle}>Departments</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "1rem",
              }}
            >
              {college.departments.map((dept) => (
                <div key={dept.short} style={cardStyle}>
                  <h3
                    style={{
                      marginBottom: "0.25rem",
                      fontSize: "1.1rem",
                    }}
                  >
                    {dept.name} ({dept.short})
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "#4b5563",
                      lineHeight: 1.5,
                    }}
                  >
                    {dept.about}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 style={sectionTitleStyle}>Contact</h2>
            <p style={{ marginBottom: "0.5rem" }}>
              <strong>Phone:</strong> {college.contact.phone}
            </p>
            <p style={{ marginBottom: "0.5rem" }}>
              <strong>Email:</strong> {college.contact.email}
            </p>
            <p style={{ marginBottom: "0.5rem" }}>
              <strong>Website:</strong>{" "}
              <a
                href={college.contact.website}
                target="_blank"
                rel="noreferrer"
                style={{ color: "#2563eb", textDecoration: "underline" }}
              >
                {college.contact.website}
              </a>
            </p>
            <p style={{ marginBottom: "0.5rem" }}>
              <strong>Address:</strong> {college.contact.address}
            </p>
          </section>
        </section>
      </main>
    </>
  );
}

// Simple inline style objects (just to keep everything in one file)
const cardStyle = {
  background: "#f9fafb",
  borderRadius: "12px",
  padding: "1rem",
  border: "1px solid #e5e7eb",
};

const cardLabelStyle = {
  fontSize: "0.8rem",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  color: "#6b7280",
  marginBottom: "0.25rem",
};

const cardValueStyle = {
  fontSize: "0.98rem",
  fontWeight: 600,
  color: "#111827",
};

const sectionTitleStyle = {
  fontSize: "1.3rem",
  marginBottom: "0.75rem",
};
