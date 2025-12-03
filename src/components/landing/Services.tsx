import { Eye, Stethoscope, Pill, Glasses } from "lucide-react";

const services = [
  {
    icon: Eye,
    title: "Eye Examination",
    description:
      "Comprehensive eye exams using state-of-the-art equipment to ensure your vision is at its best.",
  },
  {
    icon: Stethoscope,
    title: "Diagnosis & Treatment",
    description:
      "Expert diagnosis and treatment of various eye conditions by our experienced ophthalmologists.",
  },
  {
    icon: Glasses,
    title: "Prescription Eyeglasses",
    description:
      "Wide selection of high-quality eyeglasses from leading brands to suit your style and needs.",
  },
  {
    icon: Pill,
    title: "Medical Supplies",
    description:
      "Premium eye drops, medications, and medical supplies for your eye care needs.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive eye care and medical services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-beige-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-beige-100"
              >
                <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
