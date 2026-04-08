import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    title: 'DevOps Engineer',
    company: 'Cardinal Health',
    location: 'United States',
    period: 'Jan 2025 - Present',
    // description:
      // 'Designed, deployed, and operated scalable multi-cloud infrastructure while leading DevOps, DevSecOps, and automation initiatives for production-grade systems',
    responsibilities: [
    	'Designed and developed backend services and APIs, processing 1,500+ concurrent requests with <200ms latency, ensuring reliable and accurate data handling for critical systems',
'Implemented Kubernetes-based auto-scaling and load balancing, improving system availability to 99.9% uptime and handling 2x traffic spikes without performance degradation',
'Designed and maintained cloud-native backend services and RESTful APIs supporting 1,500+ concurrent requests with <200ms latency, ensuring high availability, scalability, and reliability of critical systems',
'Architected and deployed containerized microservices on AWS EKS (Kubernetes), improving system scalability by 3x and enabling auto-scaling, load balancing, and fault tolerance','Built and optimized CI/CD pipelines using Jenkins, GitHub Actions, and GitOps practices, reducing release cycle time by 38% and enabling zero-downtime deployments',
'Implemented Infrastructure as Code (IaC) using Terraform, reducing provisioning time by 50% and ensuring repeatable, version-controlled infrastructure',

     ],
    tools: [
      'AWS',
      'Azure',
      'GCP',
      'Kubernetes',
      'Terraform',
      'Jenkins',
      'ArgoCD',
      'Kafka',
      'Prometheus',
      'Grafana',
      'CI/CD',
      'AI-assisted development tools',
      'GitHub Copilot',
      'Maven',

    
    ],
  },
  {
    title: 'Cloud Engineer',
    company: 'Wells Fargo',
    location: 'India',
    period: 'Jan 2022 - Jul 2024',
    // description:
      // 'Focused on automation, cloud monitoring, containerization, and security while supporting distributed cloud-native systems',
    responsibilities: [
      'Contributed to cloud migration initiatives, successfully migrating 5+ applications with zero critical downtime and improving performance by 20%',
'Improved system uptime and reliability by implementing health checks and alerting, reducing unplanned downtime by 28%',
'Enhanced system performance through database optimization, caching strategies, and query tuning, increasing throughput by 10%',
'Monitored systems using logging, metrics, and alerting tools, improving system observability, reliability, and incident response',
'Collaborated with cross-functional teams to support production deployments, incident management, and root cause analysis (RCA) in a 24/7 environment',
'Created and maintained runbooks and technical documentation, reducing onboarding time for new engineers by 30%',
    ],
    tools: [
      'AWS',
      'Azure',
      'Python', 
      'Bash',
      'Linux',
      'PowerShell',
      'observability',
      'alerting',
      'docker',
      'CI/CD'

    ],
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
              My professional journey in Cloud and DevOps Engineering
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.period}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
                className={`relative pl-8 md:pl-0 pb-12 last:pb-0 ${
                  index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                }`}
              >
                <div className="absolute left-0 md:left-1/2 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 z-10" />

                <div className={`card-glass p-6 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div
                    className={`flex items-center gap-2 mb-2 ${
                      index % 2 === 0 ? 'md:justify-end' : ''
                    }`}
                  >
                    <Briefcase className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary font-medium">{exp.period}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-medium mb-1">{exp.company}</p>
                  <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>

                  {/* <p className="text-muted-foreground mb-4">{exp.description}</p> */}

                  <ul className="space-y-2 mb-4">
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
