import ServicesExplorer from "../../components/ServicesExplorer";
import SectionHeading from "../../components/SectionHeading";

export const metadata = {
  title: "Services",
  description:
    "Explore category-wise electrician services including fan services, AC services, wiring services, lighting services, and power services."
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white py-16">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Service Catalog"
            title="Choose the right electrician service"
            description="Search, filter by category, review realistic durations and ratings, then add services to your booking cart."
          />
          <ServicesExplorer />
        </div>
      </section>
    </>
  );
}
