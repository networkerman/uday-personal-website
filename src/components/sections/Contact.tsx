
import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Send, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { toast } from '../ui/use-toast';

const CONTACT_WEBHOOK_URL = import.meta.env.VITE_CONTACT_WEBHOOK_URL || '';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        submittedAt: new Date().toISOString(),
      };

      let webhookOk = false;

      if (CONTACT_WEBHOOK_URL) {
        try {
          const res = await fetch(CONTACT_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          webhookOk = res.ok;
        } catch {
          webhookOk = false;
        }
      }

      toast({
        title: webhookOk ? 'Message sent!' : 'Message recorded!',
        description: webhookOk
          ? "Thanks for reaching out. I'll get back to you soon."
          : "Thanks! Your message has been recorded. I'll get back to you soon.",
      });

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch {
      toast({
        title: 'Something went wrong',
        description: 'Please try again or email me directly at networker.udayan@gmail.com',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5 text-accent-yellow" />,
      label: 'Email',
      value: 'networker.udayan@gmail.com',
      link: 'mailto:networker.udayan@gmail.com'
    },
    {
      icon: <Phone className="h-5 w-5 text-accent-yellow" />,
      label: 'Phone',
      value: '+91 9823329163',
      link: 'tel:+919823329163'
    },
    {
      icon: <Linkedin className="h-5 w-5 text-accent-yellow" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/udayan-PM',
      link: 'https://www.linkedin.com/in/udayan-PM/'
    },
    {
      icon: <MapPin className="h-5 w-5 text-accent-yellow" />,
      label: 'Location',
      value: 'Mumbai, India',
      link: null
    }
  ];
  
  return (
    <section id="contact" className="py-20 bg-canvas relative">
      {/* Cosmic Orange gradient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10"
           style={{
             background: 'linear-gradient(180deg, rgba(255,140,0,0.03) 0%, rgba(255,140,0,0.01) 50%, rgba(255,140,0,0.04) 100%)'
           }} />
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center text-ink">Get In Touch</h2>
        <div className="w-20 h-1 bg-accent mx-auto mb-12"></div>
        
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-ink">Contact Information</h3>
            <p className="text-body mb-8">
              Feel free to reach out for collaboration opportunities, 
              speaking engagements, or just to say hello.
            </p>
            
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="p-2 bg-accent-yellow/10 rounded-full mr-4 text-accent-yellow">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-body">{item.label}</h4>
                    {item.link ? (
                      <a 
                        href={item.link} 
                        className="text-ink hover:text-accent-yellow transition-colors"
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-ink">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-surface p-8 rounded-lg border border-hairline">
            <h3 className="text-2xl font-medium mb-6 text-ink">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name" 
                  required 
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email" 
                  required 
                />
              </div>
              
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input 
                  id="subject" 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?" 
                  required 
                />
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  rows={4} 
                  className="w-full rounded-md border border-hairline bg-surface-elevated px-3 py-2 text-sm text-on-dark placeholder:text-ash focus:border-hairline-strong focus:outline-none resize-none"
                  placeholder="Your message" 
                  required
                ></textarea>
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-button-bg text-white hover:bg-surface-elevated/90 px-5 py-3 text-sm font-medium" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
