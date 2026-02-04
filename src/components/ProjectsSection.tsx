import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Folder } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'Kubernetes Multi-Cluster Manager',
    description: 'A CLI tool for managing multiple Kubernetes clusters with unified authentication, context switching, and resource deployment across environments.',
    techStack: ['Go', 'Kubernetes', 'gRPC', 'Redis'],
    achievements: ['Reduced cluster switching time by 80%', 'Used by 500+ developers'],
    github: 'https://github.com',
    demo: null,
  },
  {
    title: 'Automated Infrastructure Pipeline',
    description: 'Complete CI/CD pipeline for infrastructure provisioning using GitOps principles. Includes automated testing, security scanning, and drift detection.',
    techStack: ['Terraform', 'GitHub Actions', 'AWS', 'OPA'],
    achievements: ['Zero-downtime deployments', 'Reduced provisioning time by 60%'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Cloud Cost Optimizer',
    description: 'ML-powered tool that analyzes cloud resource usage patterns and provides automated recommendations for cost optimization and right-sizing.',
    techStack: ['Python', 'AWS', 'TensorFlow', 'Grafana'],
    achievements: ['35% average cost reduction', 'Saved $2M+ annually for clients'],
    github: 'https://github.com',
    demo: null,
  },
  {
    title: 'Container Security Scanner',
    description: 'Real-time container image vulnerability scanner integrated with CI/CD pipelines. Provides detailed reports and automated remediation suggestions.',
    techStack: ['Python', 'Docker', 'Trivy', 'PostgreSQL'],
    achievements: ['Scans 10K+ images daily', 'Integrated with 50+ pipelines'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Microservices Monitoring Stack',
    description: 'Custom observability platform built on Prometheus and Grafana with custom exporters, alerting rules, and automated incident response.',
    techStack: ['Prometheus', 'Grafana', 'Go', 'Kubernetes'],
    achievements: ['99.99% uptime achieved', 'MTTR reduced by 70%'],
    github: 'https://github.com',
    demo: null,
  },
  {
    title: 'Disaster Recovery Automation',
    description: 'Automated DR solution with cross-region replication, failover testing, and one-click recovery procedures for critical infrastructure.',
    techStack: ['AWS', 'Terraform', 'Lambda', 'Route53'],
    achievements: ['RTO reduced to 15 minutes', 'RPO reduced to 5 minutes'],
    github: 'https://github.com',
    demo: null,
  },
];

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="section-heading">Featured Projects</h2>
            <p className="section-subheading mx-auto">
              A selection of projects that showcase my expertise
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="card-glass p-6 flex flex-col h-full group hover:border-primary/50 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <Folder className="w-10 h-10 text-primary" />
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github size={18} />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs font-mono rounded bg-primary/10 text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-1">
                    {project.achievements.map((achievement) => (
                      <li key={achievement} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">▹</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center mt-12"
          >
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                View All Projects on GitHub
                <Github className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
