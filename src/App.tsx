import "./App.css";
import type { MouseEvent } from "react";

function App() {
  const handleClick = (event: MouseEvent) => console.log (event);
  return (
    <div className="page">
      <header className="nav">
        <div className="logo">LandingPage</div>
        <nav>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Simple landing page title</h1>
          <p>
            Welcome to the Landing Page.
          </p>
          <button onClick={handleClick}>Get Started</button>
        </section>

        <section id="features" className="section">
          <h2>Features</h2>
          <ul>
            <li>Easy to use</li>
            <li>Fast and responsive</li>
            <li>Clean design</li>
          </ul>
        </section>

        <section id="about" className="section">
          <h2>About</h2>
          <p>This section contains information about the project.</p>
        </section>

        <section id="contact" className="section">
          <h2>Contact</h2>
          <p>Email: xyz@gmail.com</p>
          <p>Phone: +1234567890</p>
        </section>
      </main>
    </div>
  );
}

export default App;