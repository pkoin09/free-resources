import PageLayout from "../components/PageLayout";
import "../styles/pages/home.css";

export default function HomePage() {
  return (
    <PageLayout
      page="home"
      footerDescription="A growing directory of learning and work resources."
    >
      <main id="top">
        <section className="home-hero">
          <div className="home-hero-copy">
            <div className="eyebrow">A growing public resource directory</div>
            <h1>
              Useful resources.
              <br />
              <em>In one place.</em>
            </h1>
            <p>
              Explore university learning and local job resources, gathered with
              care and linked to their original sources.
            </p>
          </div>
          <div className="home-choices" aria-label="Explore resources">
            <a className="home-choice" href="./courses/">
              <span className="home-choice-number">01 / LEARN</span>
              <h2>Courses</h2>
              <p>
                Browse free university courses, lectures, and learning
                materials.
              </p>
              <span className="home-choice-link">
                Explore courses <span aria-hidden="true">↗</span>
              </span>
            </a>
            <a className="home-choice" href="./jobs/">
              <span className="home-choice-number">02 / WORK</span>
              <h2>Jobs</h2>
              <p>
                Find a guide to work opportunities, training, and support in the
                Greater South Bay.
              </p>
              <span className="home-choice-link">
                Explore jobs <span aria-hidden="true">↗</span>
              </span>
            </a>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
