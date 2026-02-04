import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    title: 'Senior DevOps Engineer',
    company: 'Tech Corp',
    location: 'San Francisco, CA',
    period: 'Jan 2022 - Present',
    description: 'Lead DevOps initiatives for a platform serving 10M+ users. Architect and implement cloud-native solutions at scale.',
    responsibilities: [
      'Architected multi-region Kubernetes infrastructure reducing latency by 40%',
      'Led migration from monolith to microservices, improving deployment frequency 10x',
      'Implemented GitOps workflow with ArgoCD, achieving 99.99% uptime',
      'Mentored team of 5 junior engineers on cloud-native best practices',
    ],
    tools: ['AWS', 'Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus'],
  },
  {
    title: 'DevOps Engineer',
    company: 'StartupXYZ',
    location: 'New York, NY',
    period: 'Jun 2020 - Dec 2021',
    description: 'Established DevOps practices from ground up for a fast-growing fintech startup.',
    responsibilities: [
      'Built complete CI/CD pipeline reducing deployment time from days to hours',
      'Containerized 20+ applications and orchestrated with Kubernetes',
      'Implemented infrastructure as code saving 30 hours/week in manual work',
      'Set up comprehensive monitoring and alerting system',
    ],
    tools: ['Azure', 'Docker', 'Jenkins', 'Ansible', 'Grafana'],
  },
  {
    title: 'Cloud Engineer',
    company: 'Global Solutions Inc.',
    location: 'Boston, MA',
    period: 'Aug 2018 - May 2020',
    description: 'Managed cloud infrastructure for enterprise clients across various industries.',
    responsibilities: [
      'Managed AWS infrastructure for 15+ enterprise clients',
      'Automated backup and disaster recovery procedures',
      'Reduced cloud costs by 35% through resource optimization',
      'Implemented security best practices and achieved SOC 2 compliance',
    ],
    tools: ['AWS', 'CloudFormation', 'Python', 'Linux', 'ELK Stack'],
  },
];

export const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="section-heading">Work Experience</h2>
            <p className="section-subheading mx-auto">
              My professional journey in DevOps and Cloud Engineering
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
                className={`relative pl-8 md:pl-0 pb-12 last:pb-0 ${
                  index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                }`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-0 md:left-1/2 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 z-10`} />

                <div className={`card-glass p-6 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <Briefcase className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary font-medium">{exp.period}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-medium mb-1">{exp.company}</p>
                  <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>
                  
                  <p className="text-muted-foreground mb-4">{exp.description}</p>
                  
                  <ul className={`space-y-2 mb-4 ${index % 2 === 0 ? 'md:text-left' : ''}`}>
                    {exp.responsibilities.map((resp) => (
                      <li key={resp} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1 shrink-0">▹</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    {exp.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-1 text-xs font-mono rounded bg-primary/10 text-primary"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
