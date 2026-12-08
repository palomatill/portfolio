import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro/Intro";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import SignupWidget from "@/components/SignupWidget";
import WorkWidget from "@/components/WorkWidget";
import SkillsWidget from "@/components/SkillsWidget";
import "./Home.css";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Portfolio - Home",
  description: "Home page of my portfolio.",
};

// The articles we show on the Home page
const articles = [
  {
    date: "December 2026",
    title: "Building my first portfolio",
    text: "This semester my team built this website with Next.js and Tailwind. I worked on the Home page header and the light and dark switch.",
  },
  {
    date: "November 2026",
    title: "What I learned about Git",
    text: "Working on a team taught me to pull the newest changes before I start. I also learned how to fix a merge conflict when two people edit the same file.",
  },
  {
    date: "October 2026",
    title: "Learning React components",
    text: "Breaking a page into small components made my code much easier to read. Each part of this page is its own file.",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-shell">
        <div className="home-content">
          <Navbar active="Home" />

          <Intro />

          <main className="home-grid">
            <section className="home-articles" aria-label="Articles">
              {articles.map((article, index) => (
                <ArticleCard
                  key={index}
                  date={article.date}
                  title={article.title}
                  text={article.text}
                />
              ))}
            </section>

            <aside className="home-sidebar">
              <SignupWidget />
              <WorkWidget />
              <SkillsWidget />
            </aside>
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}