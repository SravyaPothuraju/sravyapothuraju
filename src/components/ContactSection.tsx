import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Linkedin, Github, Send, MapPin, FileDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { sendContactEmail } from "../contact";


const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sravyapothuraju1528@gmail.com',
    href: 'mailto:sravyapothuraju1528@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: '/in/sravyapothuraju',
    href: 'https://www.linkedin.com/in/sravya-pothuraju/',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@sravyapothuraju',
    href: 'https://github.com/SravyaPothuraju',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Overland Park, KS',
    href: null,
  },
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  const result = await sendContactEmail(formData);

  if (result.success) {
    alert("Thank you for reaching out. I'll get back to you soon.!");
    setFormData({ name: "", email: "", message: "" });
  } else {
    alert("Failed to send message. Try again.");
  }

  setIsSubmitting(false);
};

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsSubmitting(true);
    
  //   // Simulate form submission
  //   await new Promise(resolve => setTimeout(resolve, 1000));
    
  //   toast({
  //     title: "Message sent!",
  //     description: "Thank you for reaching out. I'll get back to you soon.",
  //   });
    
  //   setFormData({ name: '', email: '', message: '' });
  //   setIsSubmitting(false);
  // };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="section-heading">Get In Touch</h2>
            <p className="section-subheading mx-auto">
              I'm currently open to new opportunities. Let's connect!
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4 mb-8">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <info.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* <div className="card-glass p-6">
                <h4 className="font-semibold mb-2">Download Resume</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Get a PDF copy of my complete resume with detailed work history.
                </p>
                <Button className="gap-2 w-full sm:w-auto">
                  <FileDown size={18} />
                  Download Resume (PDF)
                </Button>
              </div> */}
              {/* <div className="card-glass p-6">
  <h4 className="font-semibold mb-2">Download Resume</h4>
  <p className="text-sm text-muted-foreground mb-4">
    Get a PDF copy of my complete resume with detailed work history.
  </p>

  <a
    href="/resume/Sravya_Pothuraju_Cloud_DevOps_Engineer_Resume.pdf"
    download
    target="_blank"
    rel="noopener noreferrer"
  >
    <Button className="gap-2 w-full sm:w-auto">
      <FileDown size={18} />
      Download Resume (PDF)
    </Button>
  </a>
</div> */}
            </motion.div>

            {/* Contact Form
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="card-glass p-6">
                <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-secondary/50 border-border"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-secondary/50 border-border"
                    />
                  </div>
                  <div>
                    <Textarea
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="bg-secondary/50 border-border resize-none"
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <Send size={18} />
                  </Button>
                </form>
              </div>
            </motion.div> */}
          </div>
        </div>
      </div>
    </section>
  );
};
