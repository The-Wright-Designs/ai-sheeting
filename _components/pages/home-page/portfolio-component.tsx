import Heading from "@/_components/ui/heading";
import PortfolioSlider from "@/_components/ui/portfolio-slider";
import generalData from "@/_data/general-data.json";

const PortfolioComponent = () => {
  return (
    <section id="projects" className="flex flex-col gap-10 pb-15 scroll-mt-10">
      <Heading>Projects</Heading>
      <PortfolioSlider images={generalData.homePage.portfolio} />
    </section>
  );
};

export default PortfolioComponent;
