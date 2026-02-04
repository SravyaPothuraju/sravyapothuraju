import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Cloud, Server, GitBranch, Shield } from 'lucide-react';

const highlights = [
  {
    icon: Cloud,
    title: 'Cloud Architecture',
    description: 'Designing and implementing scalable cloud solutions on AWS, Azure, and GCP.',
  },
  {
    icon: Server,
    title: 'Infrastructure as Code',
    description: 'Automating infrastructure provisioning with Terraform and CloudFormation.',
  },
  {
    icon: GitBranch,
    title: 'CI/CD Pipelines',
    description: 'Building robust deployment pipelines for continuous delivery.',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'Implementing security best practices and compliance standards.',
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="section-heading">About Me</h2>
            <p className="section-subheading mx-auto">
              Passionate about building reliable, scalable, and automated infrastructure
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg">
                  I'm a Cloud & DevOps Engineer with <span className="text-primary font-medium">5+ years</span> of 
                  experience in designing, implementing, and maintaining cloud infrastructure at scale.
                </p>
                <p>
                  My expertise spans across major cloud platforms including AWS, Azure, and Google Cloud. 
                  I specialize in containerization with Docker and Kubernetes, CI/CD pipeline automation, 
                  and Infrastructure as Code using Terraform and Ansible.
                </p>
                <p>
                  I'm passionate about automation, reliability engineering, and building systems that 
                  enable development teams to ship faster and more safely. I believe in the power of 
                  DevOps culture and continuous improvement.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="card-glass p-6 hover:border-primary/50 transition-colors duration-300"
                >
                  <item.icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
