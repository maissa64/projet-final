import PropertyForm from "./PropertyForm";

export default function Services({ onEstimationSubmit = () => {} }) {
  return (
    <section id="services" className="py-24" style={{ backgroundColor: '#FFF8E7' }}>
      <div className="container flex justify-center">
        <div className="w-full max-w-3xl rounded-3xl border shadow-card p-6 sm:p-8" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E5E5' }}>
          <PropertyForm onSubmitted={onEstimationSubmit} />
        </div>
      </div>
    </section>
  );
}