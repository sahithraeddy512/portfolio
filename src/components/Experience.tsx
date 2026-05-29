import * as React from 'react';
import { Calendar, MapPin, Building } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { motion, Variants, useReducedMotion } from 'framer-motion';

function useParallaxTilt() {
  const ref = React.useRef(null);
  const handleMouseMove = (e: React.MouseEvent) => {
    const card = ref.current as HTMLDivElement;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * -10;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08)`;
  };
  const handleMouseLeave = () => {
    const card = ref.current as HTMLDivElement;
    if (!card) return;
    card.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)';
  };
  return { ref, handleMouseMove, handleMouseLeave };
}

const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18, ease: [0.4, 0, 0.2, 1] }
  }
};

const fadeInVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } }
};

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();
  const experiences = [
    {
      company: "Genesis Technology Pvt Ltd",
      role: "Full Stack Developer",
      duration: "Nov 2024 – Present",
      location: "Remote",
      current: true,
      description: [
        "Designed and developed scalable Spring Boot microservices architecture with 15+ distributed services.",
        "Developed RESTful APIs and SOAP Web Services supporting enterprise integrations.",
        "Improved response times by 35% using Java Streams, Collections, and performance optimization techniques.",
        "Implemented Kafka, RabbitMQ, and JMS event-driven systems processing over 5,000 messages per minute.",
        "Deployed cloud-native applications on AWS and Azure using Docker and Kubernetes.",
        "Automated CI/CD pipelines using GitHub Actions and Maven.",
        "Reduced MTTR by 35% using Azure Monitor, CloudWatch, and Splunk.",
        "Integrated Generative AI and RAG-based solutions reducing manual query resolution efforts by 50%.",
        "Collaborated with Agile teams through code reviews, sprint planning, and architecture discussions."
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Kafka",
        "RabbitMQ",
        "JMS",
        "AWS",
        "Azure",
        "Docker",
        "Kubernetes",
        "GitHub Actions",
        "Maven",
        "Generative AI",
        "RAG"
      ]
    },
    {
      company: "L&T Technology Services",
      role: "Java Full Stack Developer",
      duration: "Jun 2023 – Oct 2024",
      location: "Pune, India",
      current: false,
      description: [
        "Developed 20+ enterprise-grade Java microservices features across 200K+ lines of code.",
        "Supported migration from Java 8 to Java 21.",
        "Improved application throughput by 25%.",
        "Optimized database performance reducing latency by 45%.",
        "Implemented Factory, Strategy, and Observer design patterns.",
        "Developed REST APIs and SOAP services.",
        "Reduced production issue resolution time from 2 hours to under 45 minutes.",
        "Maintained Jenkins CI/CD pipelines and automated testing frameworks.",
        "Reduced regression testing effort by 50%."
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Java 21",
        "Jenkins",
        "REST APIs",
        "SOAP",
        "Database Optimization",
        "Design Patterns",
        "Automated Testing"
      ]
    }
  ];

  return (
    <section id="experience" className="section-padding">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerVariants}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="gradient-text">Experience</span>
        </h2>
        <div className="grid gap-8">
          {experiences.map((exp, index) => {
            const { ref, handleMouseMove, handleMouseLeave } = useParallaxTilt();
            return (
              <motion.div
                key={index}
                variants={fadeInVariant}
                transition={{ duration: 0.7, delay: 0.1 * index, ease: [0.4, 0, 0.2, 1] }}
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ willChange: 'transform', ...(shouldReduceMotion ? { transform: 'none' } : {}) }}
              >
                {/* Render your experience card/step here, e.g.: */}
                <Card className="card-glow border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4">
                      <Building className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{exp.company}</h3>
                        <p className="text-sm text-muted-foreground font-medium">{exp.role}</p>
                        <p className="text-xs text-muted-foreground">{exp.duration}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside text-muted-foreground mb-4">
                      {exp.description.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                    <div className="space-y-2">
                      <h5 className="text-sm font-semibold text-foreground">Technologies Used</h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span 
                            key={idx}
                            className="px-3 py-1 bg-secondary border border-primary/20 rounded-full text-xs font-medium text-secondary-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;