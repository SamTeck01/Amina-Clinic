import { GraduationCap } from "lucide-react";

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    specialty: "Ophthalmologist",
    credentials: "MD, FACS",
    bio: "With over 15 years of experience in eye care and surgery.",
    image: null,
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Optometrist",
    credentials: "OD",
    bio: "Specialized in vision therapy and pediatric eye care.",
    image: null,
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Ophthalmologist",
    credentials: "MD",
    bio: "Expert in cataract surgery and retinal diseases.",
    image: null,
  },
];

export default function Doctors() {
  return (
    <section id="doctors" className="py-20 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Meet Our Doctors
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experienced professionals dedicated to your eye health
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Doctor image placeholder */}
              <div className="aspect-square bg-gradient-to-br from-beige-200 to-beige-300 flex items-center justify-center">
                <GraduationCap className="h-32 w-32 text-beige-400" />
              </div>

              {/* Doctor info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-1">
                  {doctor.name}
                </h3>
                <p className="text-primary font-semibold mb-1">
                  {doctor.specialty}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  {doctor.credentials}
                </p>
                <p className="text-muted-foreground">{doctor.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
