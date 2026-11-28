import TeamGrid from "@/components/TeamGrid";
import { work } from "@/data/work";

export default function AboutSection() {
  return (
    <section className="relative bg-white text-black py-24 px-6 md:px-20 z-10">
      <img
        src="/logo.jpg"
        alt="Background Logo"
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none -z-10 w-[500px]"
      />

      <div id="mission" className="max-w-4xl mb-20 scroll-mt-32">
        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed">
          Our mission is to empower individuals and families to reach stability and self-sufficiency so stronger, culturally rooted communities can thrive. By improving financial security, mental health, and physical well-being, we restore care, accountability, and connection to bridge the gap between common services and what people truly need.
        </p>
      </div>

      <div id="work" className="max-w-4xl mb-20 scroll-mt-32">
        <h2 className="text-2xl font-bold mb-10">Our Work</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {work.map((item, i) => (
            <div
              key={i}
              className="bg-gray-200 p-6 flex flex-col justify-center text-center hover:bg-gray-300 transition"
            >
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div id="team" className="max-w-4xl mb-20 scroll-mt-32">
        <h2 className="text-2xl font-bold mb-4">Our Team</h2>
        <p className="text-gray-700 leading-relaxed">
          Grounded, accountable, and community-driven. Our team brings lived experience and professional expertise to the work of building real pathways from crisis to independence. We operate with clarity, structure, and integrity. Meeting people where they are while holding a long-term vision for stability, skill-building, and generational growth.
        </p>
      </div>

      <TeamGrid />
    </section>
  );
}
