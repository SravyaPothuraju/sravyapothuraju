import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Folder } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'Three-tier application deployment on AWS ',
    description: 'Deployed a production-style three-tier MERN architecture on AWS with multi-AZ high availability, private networking, and secure ALB-based traffic management.',
    techStack: ['VPC', 'Subnets', 'NAT', 'IGW', 'Route tables', 'security groups', 'ALB', 'EC2'],
    achievements: [ "Reduced external attack surface by 100% by eliminating public EC2 IPs and SSH access",
          "Improved availability by 99.9% through multi-AZ deployment and ALB health checks",
          "Designed 6-subnet VPC architecture for complete network isolation"],
    github: 'https://github.com/SravyaPothuraju/Three-tier-book-app'
  },
  {
    title: 'Automated Infrastructure Pipeline',
    description: 'Complete CI/CD pipeline for infrastructure provisioning using GitOps principles. Includes automated testing, security scanning, and drift detection.',
    techStack: ['Terraform', 'GitHub Actions', 'AWS', 'OPA'],
    achievements: ['Zero-downtime deployments', 'Reduced provisioning time by 60%']
  },
  {
    title: 'Cloud Cost Optimizer',
    description: 'ML-powered tool that analyzes cloud resource usage patterns and provides automated recommendations for cost optimization and right-sizing.',
    techStack: ['Python', 'AWS', 'TensorFlow', 'Grafana'],
    achievements: ['35% average cost reduction', 'Saved $2M+ annually for clients']
  },
  {
    title: 'Container Security Scanner',
    description: 'Real-time container image vulnerability scanner integrated with CI/CD pipelines. Provides detailed reports and automated remediation suggestions.',
    techStack: ['Python', 'Docker', 'Trivy', 'PostgreSQL'],
    achievements: ['Scans 10K+ images daily', 'Integrated with 50+ pipelines']
   
  },
  {
    title: 'Serverless application deployment on AWS',
    description: 'Deployed a fully serverless student management application on AWS using Lambda, API Gateway, DynamoDB, S3, and CloudFront, implementing an event-driven, scalable, and highly available cloud architecture with zero server management.',
    techStack: ['Lambda functions', 'DynamoDB', 'S3', 'cloudfront', 'API Gateway'],
    achievements : [
    "Reduced server management overhead by 100% by implementing a fully serverless architecture using AWS Lambda and API Gateway",
    "Improved scalability and availability to 99.9% by leveraging auto-scaling AWS managed services (Lambda, DynamoDB, CloudFront)"], 
     github: 'https://github.com/SravyaPothuraju/AWS-Serverless-Deployment',
  },
  {
    title: 'Dockerized multi-container IMS application using Docker Compose',
    description: 'Containerized and orchestrated a MERN Inventory Management application using Docker and Docker Compose, implementing custom networking, volume management, and multi-stage builds to create a production-ready DevOps deployment workflow.',
    techStack: ['Docker Desktop', 'Docker Compose', 'MongoDB', 'Express', 'React', 'Node.js','networks', 'volumes'],
    achievements : [
        "Reduced container deployment complexity by 70% by automating multi-service setup using Docker Compose",
        "Optimized Docker image size by 40% through multi-stage builds, improving build efficiency and container startup time"],
    github: 'https://github.com/SravyaPothuraju/docker-compose-mern-stack',
  },
   {
    title: 'DevOps Deployment with Docker, Jenkins CI/CD, and AWS',
    description: 'This project demonstrates a professional-grade DevOps workflow for a two-tier web application. The backend is built with Python Flask, and the database uses MySQL, both fully containerized with Docker.',
    techStack: [ 'Docker Compose', 'python','Jenkins','CI/CD', 'AWS', 'networks', 'volumes'],
    achievements : [
        "Reduced container deployment complexity by 70% by automating multi-service setup using Docker ComposeReduced deployment time by 70% by automating the build, test, and deployment process using Jenkins CI/CD and Docker Compose.",
        "Improved developer productivity by 50% by integrating automated image builds and Docker Hub image pushes directly from Jenkins pipelines."],
    github: 'https://github.com/SravyaPothuraju/two-tier-devops-deployment',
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
                    {/* {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )} */}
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
              <a href="https://github.com/sravyapothuraju" target="_blank" rel="noopener noreferrer">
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
