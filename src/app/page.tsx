 export default function Home() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f5f7fa",
        color: "#333",
        minHeight: "100vh",
      }}
    >
      {/* Navbar */}
      <header
        style={{
          background: "#0d47a1",
          color: "#fff",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "26px", fontWeight: "bold" }}>My Pro Project</h1>
        <nav style={{ display: "flex", gap: "20px" }}>
          <span>Home</span>
          <span>Features</span>
          <span>About</span>
          <span>Contact</span>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          padding: "80px 20px",
          background: "linear-gradient(135deg,#0d47a1,#1976d2)",
          color: "#fff",
        }}
      >
        <h2 style={{ fontSize: "40px", fontWeight: "bold" }}>
          Welcome to My Professional Website
        </h2>
        <p style={{ fontSize: "18px", margin: "20px 0" }}>
          Built with Next.js 15 – Fast, Modern, and Powerful.
        </p>
        <button
          style={{
            padding: "12px 24px",
            fontSize: "18px",
            background: "#ffca28",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Get Started
        </button>
      </section>

      {/* Features */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          maxWidth: "1100px",
          margin: "60px auto",
          padding: "0 20px",
        }}
      >
        {[
          { title: "🚀 Speed", desc: "Super fast performance with Next.js." },
          { title: "🎨 Design", desc: "Clean and modern UI/UX layouts." },
          { title: "⚡ Power", desc: "Optimized code without extra packages." },
        ].map((item, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <h3 style={{ fontSize: "22px", marginBottom: "10px" }}>
              {item.title}
            </h3>
            <p style={{ fontSize: "16px", color: "#555" }}>{item.desc}</p>
          </div>
        ))}
      </section>

      {/* About Section */}
      <section
        style={{
          background: "#e3f2fd",
          padding: "40px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>About Us</h2>
        <p style={{ maxWidth: "700px", margin: "0 auto", fontSize: "18px" }}>
          We create professional web solutions using the latest technologies.
          Our focus is on speed, quality, and user-friendly design that helps
          businesses grow online.
        </p>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#0d47a1",
          color: "#fff",
          textAlign: "center",
          padding: "20px",
          marginTop: "40px",
        }}
      >
        <p>© 2025 My Pro Project. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
