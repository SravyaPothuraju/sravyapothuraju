import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const education = [
  {
    degree: 'Master of Science in Computer Science',
    institution: 'University Of Central Missouri',
    year: '2024 - 2026',
    description: 'Specialized in Distributed Systems and Cloud Computing. Research focus on container orchestration and microservices architecture.',
    coursework: ['Distributed Systems', 'Cloud Computing', 'Network Security', 'Machine Learning'],
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'SV College Of Engineering',
    year: '2019 - 2023',
    description: 'Graduated with honors. Strong foundation in software engineering, networking, and system administration.',
    coursework: ['Data Structures', 'Operating Systems', 'Database Management', 'Computer Networks'],
  },
];

// const certifications = [
//   { name: 'AWS Solutions Architect Professional', issuer: 'Amazon Web Services', year: '2023' },
//   { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF', year: '2022' },
//   { name: 'HashiCorp Terraform Associate', issuer: 'HashiCorp', year: '2022' },
//   { name: 'Azure DevOps Engineer Expert', issuer: 'Microsoft', year: '2021' },
// ];

export const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="section-heading">Education</h2>
            <p className="section-subheading mx-auto">
              Academic foundation 
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="card-glass p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-1">{edu.degree}</h3>
                    <p className="text-primary font-medium mb-1">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground mb-4">{edu.year}</p>
                    <p className="text-muted-foreground mb-4">{edu.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {/* <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Professional Certifications</h3>
            </div> */}
            {/* <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className="card-glass p-4 hover:border-primary/50 transition-colors duration-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">{cert.year}</span>
                  </div>
                  <h4 className="font-medium text-sm text-foreground mb-1">{cert.name}</h4>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                </motion.div>
              ))}
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
