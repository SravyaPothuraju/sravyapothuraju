// import { motion } from 'framer-motion';
// import { useInView } from 'framer-motion';
// import { useRef } from 'react';
// import { Briefcase } from 'lucide-react';

// const experiences = [
//   {
//     title: 'Cloud DevOps Engineer',
//     company: 'Tech Corp',
//     location: 'San Francisco, CA',
//     period: 'Jan 2022 - Present',
//     description: 'Lead DevOps initiatives for a platform serving 10M+ users. Architect and implement cloud-native solutions at scale.',
//     responsibilities: [
//       'Architected multi-region Kubernetes infrastructure reducing latency by 40%',
//       'Led migration from monolith to microservices, improving deployment frequency 10x',
//       'Implemented GitOps workflow with ArgoCD, achieving 99.99% uptime',
//       'Mentored team of 5 junior engineers on cloud-native best practices',
//     ],
//     tools: ['AWS', 'Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus'],
//   },
//   {
//     title: 'Cloud Engineer',
//     company: 'StartupXYZ',
//     location: 'New York, NY',
//     period: 'Jun 2020 - Dec 2021',
//     description: 'Established DevOps practices from ground up for a fast-growing fintech startup.',
//     responsibilities: [
//       'Built complete CI/CD pipeline reducing deployment time from days to hours',
//       'Containerized 20+ applications and orchestrated with Kubernetes',
//       'Implemented infrastructure as code saving 30 hours/week in manual work',
//       'Set up comprehensive monitoring and alerting system',
//     ],
//     tools: ['Azure', 'Docker', 'Jenkins', 'Ansible', 'Grafana'],
//   },
//   {
//     title: 'Cloud Engineer Intern',
//     company: 'Global Solutions Inc.',
//     location: 'Boston, MA',
//     period: 'Aug 2018 - May 2020',
//     description: 'Managed cloud infrastructure for enterprise clients across various industries.',
//     responsibilities: [
//       'Managed AWS infrastructure for 15+ enterprise clients',
//       'Automated backup and disaster recovery procedures',
//       'Reduced cloud costs by 35% through resource optimization',
//       'Implemented security best practices and achieved SOC 2 compliance',
//     ],
//     tools: ['AWS', 'CloudFormation', 'Python', 'Linux', 'ELK Stack'],
//   },
// ];

// export const ExperienceSection = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: '-100px' });

//   return (
//     <section id="experience" className="py-24 bg-secondary/30">
//       <div className="container mx-auto px-6">
//         <div ref={ref} className="max-w-4xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.5 }}
//             className="text-center mb-16"
//           >
//             <h2 className="section-heading">Work Experience</h2>
//             <p className="section-subheading mx-auto">
//               My professional journey in DevOps and Cloud Engineering
//             </p>
//           </motion.div>

//           <div className="relative">
//             {/* Timeline Line */}
//             <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

//             {experiences.map((exp, index) => (
//               <motion.div
//                 key={exp.title + exp.company}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={isInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
//                 className={`relative pl-8 md:pl-0 pb-12 last:pb-0 ${
//                   index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
//                 }`}
//               >
//                 {/* Timeline Dot */}
//                 <div className={`absolute left-0 md:left-1/2 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 z-10`} />

//                 <div className={`card-glass p-6 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
//                   <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
//                     <Briefcase className="w-4 h-4 text-primary" />
//                     <span className="text-sm text-primary font-medium">{exp.period}</span>
//                   </div>
                  
//                   <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
//                   <p className="text-primary font-medium mb-1">{exp.company}</p>
//                   <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>
                  
//                   <p className="text-muted-foreground mb-4">{exp.description}</p>
                  
//                   <ul className={`space-y-2 mb-4 ${index % 2 === 0 ? 'md:text-left' : ''}`}>
//                     {exp.responsibilities.map((resp) => (
//                       <li key={resp} className="text-sm text-muted-foreground flex items-start gap-2">
//                         <span className="text-primary mt-1 shrink-0">▹</span>
//                         <span>{resp}</span>
//                       </li>
//                     ))}
//                   </ul>
                  
//                   <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
//                     {exp.tools.map((tool) => (
//                       <span
//                         key={tool}
//                         className="px-2 py-1 text-xs font-mono rounded bg-primary/10 text-primary"
//                       >
//                         {tool}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };


import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    title: 'Cloud DevOps Engineer',
    company: 'Torry Harris Integration Solutions',
    location: 'India',
    period: 'Feb 2023 - Jul 2024',
    // description:
      // 'Designed, deployed, and operated scalable multi-cloud infrastructure while leading DevOps, DevSecOps, and automation initiatives for production-grade systems.',
    responsibilities: [
      // 'Designed and operated scalable cloud infrastructure on AWS (EC2, S3, IAM, VPC, RDS, Lambda, CloudWatch) and Azure (VMs, Blob Storage, Azure AD)',
      'Automated AWS, Azure, and GCP infrastructure using Terraform, CloudFormation, and Ansible, reducing manual effort by 50%',
      'Built and maintained CI/CD pipelines using Jenkins, Git, Maven, and Groovy, reducing release cycle time by 55%',
      'Managed Kubernetes workloads across EKS, AKS, and GKE for consistent multi-cloud deployments',
      'Implemented DevSecOps practices using Trivy, Snyk, SonarQube, OWASP Dependency-Check, and Checkov',
      'Designed real-time data processing pipelines using Apache Kafka, improving system throughput by 40%',
      'Managed enterprise CI/CD platforms using Jenkins, GitHub Actions, and ArgoCD for high-volume deployments',
      'Implemented monitoring and observability using Prometheus, Grafana, and the ELK Stack',
      'Used AI-assisted tools such as GitHub Copilot, Cursor, and Amazon Q to improve development efficiency',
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
      'ELK',
      'CI/CD',
      'DevSecOps',
      'AI-assisted development tools',
      'GitHub Copilot',
      'Cursor',
      'Amazon Q',
      'Groovy',
      'Maven',
      'Trivy',
      'Snyk',
      'SonarQube',
      'OWASP Dependency-Check',
      'Checkov',
    
    ],
  },
  {
    title: 'Cloud Engineer',
    company: 'Torry Harris Integration Solutions',
    location: 'India',
    period: 'May 2022 - Feb 2023',
    // description:
      // 'Focused on automation, cloud monitoring, containerization, and security while supporting distributed cloud-native systems.',
    responsibilities: [
      'Automated deployments and system tasks using Bash scripting, reducing operational errors by 35%',
      'Implemented monitoring using CloudWatch, CloudTrail, ELK Stack, and GCP Cloud Operations Suite, reducing downtime by 30%',
      'Deployed and managed Kubernetes workloads on EKS, AKS, and OpenShift using Helm, Kustomize, and kubectl',
      'Designed and troubleshot network flows using TCP/IP and DNS to resolve latency and connectivity issues',
      'Implemented containerized microservices using Docker, Docker Compose, and Docker Swarm',
      'Enforced cloud security best practices using IAM, MFA, AWS Config, Azure Security Center, and GCP Security Command Center',
      'Collaborated using Jira, Confluence, and Slack for incident management and project tracking',
    ],
    tools: [
      'AWS',
      'Azure',
      'GCP',
      'Docker',
      'Kubernetes',
      'Helm',
      'Bash',
      'ELK Stack',
      'CloudWatch',
    ],
  },
  {
    title: 'Cloud Engineer Intern',
    company: 'Torry Harris Integration Solutions',
    location: 'India',
    period: 'Jul 2021 - Apr 2022',
    // description:
      // 'Gained hands-on experience with cloud platforms, automation, and system administration through guided projects and migrations.',
    responsibilities: [
      'Worked on guided tasks involving AWS services, Linux systems, and cloud automation',
      'Participated in cloud migration projects from on-premises to AWS and Azure with minimal downtime',
      'Developed automation scripts using Python and Bash to support reporting and routine operations',
      'Participated in internal sessions on AWS IAM, Azure AD, VPC/VNet peering, and cloud CLI tools',
      'Supported Windows Server and Linux instances using PowerShell, Azure Automation Runbooks, and Google Cloud SDK',
    ],
    tools: [
      'AWS',
      'Azure',
      'GCP',
      'Python',
      'Bash',
      'Linux',
      'PowerShell',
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
