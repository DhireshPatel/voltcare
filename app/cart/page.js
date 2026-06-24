import CartClient from "../../components/CartClient";
import SectionHeading from "../../components/SectionHeading";

export const metadata = {
  title: "Cart & Booking",
  description:
    "Review selected electrician services, adjust quantities, see automatic discounts, and submit your service booking request."
};

export default function CartPage() {
  return (
    <section className="bg-slate-50 py-16">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Booking Cart"
          title="Review services and submit your booking"
          description="Adjust quantities, confirm your discount, add visit details, and send the booking request."
        />
        <CartClient />
      </div>
    </section>
  );
}
