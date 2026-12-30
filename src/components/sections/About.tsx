
import { 
  BarChart, Users, MessageSquare, BrainCircuit, 
  TrendingUp, Rocket, Plane, UtensilsCrossed 
} from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Martech', icon: <MessageSquare className="h-6 w-6" /> },
    { name: 'CPaaS', icon: <Users className="h-6 w-6" /> },
    { name: 'API', icon: <BrainCircuit className="h-6 w-6" /> },
    { name: 'UX', icon: <Rocket className="h-6 w-6" /> },
    { name: 'Automation', icon: <BarChart className="h-6 w-6" /> },
    { name: 'Growth', icon: <TrendingUp className="h-6 w-6" /> }
  ];
  
  const passions = [
    { name: 'Licensed pilot', icon: <Plane className="h-6 w-6" /> },
    { name: 'Experimental chef', icon: <UtensilsCrossed className="h-6 w-6" /> }
  ];
  
  return (
    <section id="about" className="py-20 bg-bg relative">
      {/* Cosmic Orange gradient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10"
           style={{
             background: 'linear-gradient(135deg, rgba(255,140,0,0.03) 0%, rgba(255,140,0,0.01) 50%, rgba(255,140,0,0.05) 100%)'
           }} />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center text-text">About Me</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-10"></div>
          
          <div className="space-y-6 text-lg text-subt">
            <p>
              I am a dynamic and results-driven product leader with nearly a decade of experience building and scaling B2B SaaS platforms across Martech and CPaaS ecosystems. Currently serving as Director of Products at OneXtel, I am tasked with driving the next vision of products and changing trajectories — leveraging my deep experience in CPaaS to shape the future of business communications.
            </p>
            <p>
              With an engineering degree and an MBA in Marketing from BITS Pilani, with a minor in Data Analytics, I bridge strategy and execution — from API-first architecture design and AI-driven conversational commerce to journey automation and revenue attribution dashboards. My work has powered market-leading products such as Magic Cart Checkout, Cart Abandonment Automation, and a scalable chatbot platform integrating with WhatsApp Payments, RCS, Viber, Zalo, and TikTok.
            </p>
            <p>
              Before Netcore, I partnered with BYJU'S as a Product Consultant at Capgemini Invent to enhance digital learning engagement and scalability, and contributed to Ola Electric's early GTM strategy alongside its leadership team.
            </p>
            <p>
              Passionate about innovating at the intersection of growth and technology, I thrive in cross-functional collaboration, data-driven decision making, and building products that deliver measurable ROI.
            </p>
          </div>
          
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-6 text-text">Skills & Expertise</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center p-4 rounded-lg border border-button-bg/20 bg-gradient-to-br from-button-bg/10 to-button-bg/5 hover:border-button-bg hover:shadow-lg hover:shadow-button-bg/10 transition-all hover-scale"
                >
                  <div className="p-3 bg-gradient-to-br from-button-bg/20 to-button-bg/10 rounded-full mb-3" style={{ color: 'rgb(230,128,85)' }}>
                    {skill.icon}
                  </div>
                  <span className="font-medium text-text">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-6 text-text">Side Passions</h3>
            <div className="grid grid-cols-2 gap-6">
              {passions.map((passion, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center p-4 rounded-lg border border-button-bg/20 bg-gradient-to-br from-button-bg/10 to-button-bg/5 hover:border-button-bg hover:shadow-lg hover:shadow-button-bg/10 transition-all hover-scale"
                >
                  <div className="p-3 bg-gradient-to-br from-button-bg/20 to-button-bg/10 rounded-full mb-3" style={{ color: 'rgb(230,128,85)' }}>
                    {passion.icon}
                  </div>
                  <span className="font-medium text-text">{passion.name}</span>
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
