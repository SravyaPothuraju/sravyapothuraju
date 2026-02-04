import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Cloud, 
  Container, 
  GitBranch, 
  Terminal, 
  Monitor, 
  Server, 
  Database,
  Settings
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Cloud Platforms',
    icon: Cloud,
    skills: [
      { name: 'AWS', level: 95 },
      { name: 'Azure', level: 85 },
      { name: 'Google Cloud', level: 80 },
      { name: 'DigitalOcean', level: 75 },
    ],
  },
  {
    title: 'Containers & Orchestration',
    icon: Container,
    skills: [
      { name: 'Docker', level: 95 },
      { name: 'Kubernetes', level: 90 },
      { name: 'Helm', level: 85 },
      { name: 'Podman', level: 70 },
    ],
  },
  {
    title: 'CI/CD & Automation',
    icon: GitBranch,
    skills: [
      { name: 'Jenkins', level: 90 },
      { name: 'GitHub Actions', level: 95 },
      { name: 'GitLab CI', level: 85 },
      { name: 'ArgoCD', level: 80 },
    ],
  },
  {
    title: 'Infrastructure as Code',
    icon: Settings,
    skills: [
      { name: 'Terraform', level: 95 },
      { name: 'Ansible', level: 90 },
      { name: 'CloudFormation', level: 85 },
      { name: 'Pulumi', level: 75 },
    ],
  },
  {
    title: 'Scripting & Languages',
    icon: Terminal,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Bash', level: 95 },
      { name: 'Go', level: 75 },
      { name: 'JavaScript', level: 70 },
    ],
  },
  {
    title: 'Monitoring & Observability',
    icon: Monitor,
    skills: [
      { name: 'Prometheus', level: 90 },
      { name: 'Grafana', level: 95 },
      { name: 'ELK Stack', level: 85 },
      { name: 'Datadog', level: 80 },
    ],
  },
  {
    title: 'Operating Systems',
    icon: Server,
    skills: [
      { name: 'Linux (Ubuntu/CentOS)', level: 95 },
      { name: 'Windows Server', level: 75 },
      { name: 'Alpine', level: 85 },
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'Redis', level: 85 },
      { name: 'MySQL', level: 80 },
    ],
  },
];

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="section-heading">Technical Skills</h2>
            <p className="section-subheading mx-auto">
              Technologies and tools I work with daily
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
                className="card-glass p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <category.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{skill.name}</span>
                        <span className="text-primary font-mono">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 0.8, delay: 0.2 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                          className="h-full rounded-full"
                          style={{ background: 'var(--gradient-primary)' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
