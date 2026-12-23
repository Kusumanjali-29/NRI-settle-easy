
import {
  ArrowRight,
  ArrowUpRight,
<<<<<<< HEAD
  GraduationCap,
=======
  House,
  GraduationCap,
  CarFront,
  Landmark,
  Plane,
  ClipboardCheck,
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
  ShieldCheck,
  MapPin,
  CheckCircle2
} from "lucide-react";

<<<<<<< HEAD
import { services } from "../data/services";
import "../styles/Home.css";

function Home({ onOpenService, onOpenDashboard }) {
  const handleServiceClick = (e, serviceId) => {
    if (!onOpenService) return;
    e.preventDefault();
    onOpenService(serviceId);
  };

  const handleDashboardClick = (e) => {
    if (!onOpenDashboard) return;
    e.preventDefault();
    onOpenDashboard();
  };

=======
import "../styles/Home.css";

const services = [
  {
    icon: House,
    number: "01",
    title: "Housing & Accommodation",
    description: "Discover homes, explore locations and find accommodation that feels right.",
    link: "Explore Housing"
  },
  {
    icon: GraduationCap,
    number: "02",
    title: "Education & Schools",
    description: "Explore schools, admission information and education opportunities.",
    link: "Explore Education"
  },
  {
    icon: CarFront,
    number: "03",
    title: "Transportation",
    description: "Understand your travel options and plan convenient local transportation.",
    link: "Explore Transport"
  },
  {
    icon: Landmark,
    number: "04",
    title: "Banking & Documentation",
    description: "Learn about NRI banking, important documents and essential procedures.",
    link: "Explore Resources"
  },
  {
    icon: Plane,
    number: "05",
    title: "Relocation Planner",
    description: "Organise your move with a structured plan for every important step.",
    link: "Plan Your Move"
  },
  {
    icon: ClipboardCheck,
    number: "06",
    title: "Moving Checklist",
    description: "Keep track of important tasks and monitor your relocation progress.",
    link: "View Checklist"
  }
];

function Home({ onSignupClick }) {
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">
            <span></span> YOUR NEW BEGINNING STARTS HERE
          </span>

          <h1>
            Your New Life<br />
            in India<br />
            <em>Starts Here.</em>
          </h1>

          <p>
            Moving back to India is more than a relocation.
            It's a new chapter. We bring the information,
            resources and planning you need into one place.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              Explore Our Services <ArrowUpRight size={17} />
            </a>

            <a href="#process" className="secondary-btn">
              Discover How It Works <ArrowRight size={17} />
            </a>
          </div>
        </div>

        <div className="hero-location">
          <MapPin size={15} />
          <span>YOUR TRUSTED PARTNER FOR A SMOOTH TRANSITION</span>
        </div>

        <div className="hero-side-text">NRI SETTLE EASY · INDIA</div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section" id="about">
        <div className="intro-label">
          <span className="section-number">01 / WELCOME</span>
          <span className="gold-line"></span>
        </div>

        <div className="intro-content">
          <h2>
            A familiar destination.<br />
            <em>A completely new beginning.</em>
          </h2>

          <div className="intro-description">
            <p>
              Returning to India after years abroad comes with
              countless decisions. Finding a home, selecting
              a school, understanding documentation and
              arranging your move can feel overwhelming.
            </p>
            <p>
              NRI Settle Easy brings essential relocation
              information together, helping you approach
              your return with greater clarity and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <div>
            <span className="section-number">02 / WHAT WE OFFER</span>
            <h2>Everything you need.<br /><em>All in one place.</em></h2>
          </div>

          <p>
            From your first planning decision to settling
            into your new home, explore the resources
            designed to simplify your return.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-top">
<<<<<<< HEAD
                  <span>{service.number} · {service.badge}</span>
=======
                  <span>{service.number}</span>
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
                  <Icon size={27} strokeWidth={1.4} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

<<<<<<< HEAD
                <a
                  href={service.href}
                  className="service-link"
                  onClick={(e) => handleServiceClick(e, service.id)}
                >
=======
                <a href="/services" className="service-link">
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
                  {service.link} <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">
        <div className="why-image">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
            alt="Elegant modern Indian-inspired home interior"
          />
          <div className="image-caption">
            <span>THE COMFORT OF A NEW BEGINNING</span>
          </div>
        </div>

        <div className="why-content">
          <span className="section-number">03 / WHY NRI SETTLE EASY</span>

          <h2>
            Less searching.<br />
            <em>More settling.</em>
          </h2>

          <p>
            Your return deserves thoughtful planning.
            We make it easier to find essential information
            without jumping between multiple platforms.
          </p>

          <div className="benefit">
            <ShieldCheck />
            <div>
              <h4>Information in One Place</h4>
<<<<<<< HEAD
              <p>Bring housing, education, transport, banking and relocation planning into one portal.</p>
=======
              <p>Explore essential relocation resources through one platform.</p>
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
            </div>
          </div>

          <div className="benefit">
            <CheckCircle2 />
            <div>
<<<<<<< HEAD
              <h4>Data-Backed Housing Hub</h4>
              <p>Explore 25 Indian cities with rental and purchase benchmarks, RERA portals and home setup providers.</p>
=======
              <h4>Organised Planning</h4>
              <p>Keep your moving tasks and important decisions organised.</p>
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
            </div>
          </div>

          <div className="benefit">
            <GraduationCap />
            <div>
<<<<<<< HEAD
              <h4>Built for Returning Families</h4>
              <p>Start with housing and localities today, with education, transport and planning modules lined up next.</p>
=======
              <h4>Resources for Your Family</h4>
              <p>Explore housing, education and everyday settling needs.</p>
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="process-section" id="process">
        <div className="process-heading">
          <span className="section-number">04 / YOUR JOURNEY</span>
          <h2>Three steps to a <em>new beginning.</em></h2>
          <p>A clearer approach to planning your return to India.</p>
        </div>

        <div className="process-grid">
          <div className="process-card">
            <span className="process-number">01</span>
            <h3>Explore</h3>
            <p>Discover housing, schools, transportation and essential resources.</p>
          </div>

          <div className="process-card">
            <span className="process-number">02</span>
            <h3>Plan</h3>
            <p>Organise your relocation, documents and important moving tasks.</p>
          </div>

          <div className="process-card">
            <span className="process-number">03</span>
            <h3>Settle</h3>
            <p>Move forward with more clarity as you begin your next chapter.</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section" id="contact">
        <span>YOUR JOURNEY HOME STARTS HERE</span>
        <h2>
          India is calling.<br />
          <em>Let's make the move easier.</em>
        </h2>
        <p>
          Start exploring the resources you need to plan
          your return with confidence.
        </p>
<<<<<<< HEAD
        <a
          href="#dashboard"
          className="cta-button"
          onClick={handleDashboardClick}
        >
          Open User Dashboard <ArrowUpRight size={18} />
        </a>
=======
        <button
          className="cta-button"
          onClick={onSignupClick}
        >
          Start Your Journey <ArrowUpRight size={18} />
        </button>
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
      </section>
    </main>
  );
}

export default Home;
