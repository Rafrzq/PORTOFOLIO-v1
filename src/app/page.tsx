import QuietPortfolioTemplate from "@/components/ui/quiet-portfolio-template";
import {
  PORTFOLIO_ABOUT,
  PORTFOLIO_CERTIFICATIONS,
  PORTFOLIO_CONTEXT,
  PORTFOLIO_ESSAYS,
  PORTFOLIO_EXPERIENCE,
  PORTFOLIO_HERO,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SOCIALS,
} from "@/data/portfolio";

export default function Home() {
  return (
    <QuietPortfolioTemplate
      name={PORTFOLIO_HERO.name}
      fullName={PORTFOLIO_HERO.fullName}
      tagline={PORTFOLIO_HERO.tagline}
      location={PORTFOLIO_HERO.location}
      timeZone={PORTFOLIO_HERO.timeZone}
      email={PORTFOLIO_HERO.email}
      avatar={PORTFOLIO_HERO.avatar}
      status={PORTFOLIO_HERO.status}
      experiences={PORTFOLIO_EXPERIENCE}
      projects={PORTFOLIO_PROJECTS}
      certifications={PORTFOLIO_CERTIFICATIONS}
      essays={PORTFOLIO_ESSAYS}
      socials={PORTFOLIO_SOCIALS}
      about={
        <>
          <p>{PORTFOLIO_ABOUT}</p>
          <p>{PORTFOLIO_CONTEXT}</p>
        </>
      }
    />
  );
}
