import {
  MessageSquare, Users, BrainCircuit, Rocket, BarChart, TrendingUp, Plane, UtensilsCrossed
} from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Martech', icon: <MessageSquare className="h-5 w-5" /> },
    { name: 'CPaaS', icon: <Users className="h-5 w-5" /> },
    { name: 'API', icon: <BrainCircuit className="h-5 w-5" /> },
    { name: 'UX', icon: <Rocket className="h-5 w-5" /> },
    { name: 'Automation', icon: <BarChart className="h-5 w-5" /> },
    { name: 'Growth', icon: <TrendingUp className="h-5 w-5" /> }
  ];

  const passions = [
    { name: 'Licensed pilot', icon: <Plane className="h-5 w-5" /> },
    { name: 'Experimental chef', icon: <UtensilsCrossed className="h-5 w-5" /> }
  ];

  return (
    <section id="about" className="py-section bg-canvas">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium mb-2 text-center text-ink">About Me</h2>
          <div className="w-12 h-px bg-hairline-strong mx-auto mb-10"></div>

          <div className="space-y-5 text-body leading-relaxed">
            <p>
              I am a dynamic and results-driven Product Manager with nearly a decade of experience building and scaling B2B SaaS platforms across Martech and CPaaS ecosystems. Currently serving as Director of Products at OneXtel, I am tasked with driving the next vision of products and changing trajectories — leveraging my deep experience in CPaaS to shape the future of business communications.
            </p>
            <p>
              With a strong technical foundation from BITS Pilani and an MBA in Tech & Marketing, I bridge strategy and execution — from API-first architecture design and AI-driven conversational commerce to journey automation and revenue attribution dashboards. My work has powered market-leading products such as Magic Cart Checkout, Cart Abandonment Automation, and a scalable chatbot platform integrating with WhatsApp Payments, RCS, Viber, Zalo, and TikTok.
            </p>
            <p>
              Before Netcore, I partnered with BYJU'S as a Product Consultant at Capgemini Invent to enhance digital learning engagement and scalability, and contributed to Ola Electric's early GTM strategy alongside its leadership team.
            </p>
            <p>
              Passionate about innovating at the intersection of growth and technology, I thrive in cross-functional collaboration, data-driven decision making, and building products that deliver measurable ROI.
            </p>
          </div>

          <div className="mt-16">
            <h3 className="text-xl font-medium mb-6 text-ink">Skills & Expertise</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center p-4 rounded-lg bg-surface border border-hairline hover:border-hairline-strong transition-all"
                >
                  <div className="p-2.5 bg-surface-elevated rounded-md mb-3 text-accent-yellow">
                    {skill.icon}
                  </div>
                  <span className="text-sm font-medium text-body">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-medium mb-6 text-ink">Side Passions</h3>
            <div className="grid grid-cols-2 gap-4">
              {passions.map((passion, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center p-4 rounded-lg bg-surface border border-hairline hover:border-hairline-strong transition-all"
                >
                  <div className="p-2.5 bg-surface-elevated rounded-md mb-3 text-accent-yellow">
                    {passion.icon}
                  </div>
                  <span className="text-sm font-medium text-body">{passion.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
