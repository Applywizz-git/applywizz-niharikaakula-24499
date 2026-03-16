// import { useEffect } from 'react';
// import { motion } from 'framer-motion';
// import AOS from 'aos';
// import { Briefcase } from 'lucide-react';

// const Experience = () => {
//   useEffect(() => {
//     AOS.init({ duration: 800, once: true });
//   }, []);

//   const experience = {
//     title: 'Cybersecurity Analyst',
//     company: 'Galaxy Enterprises',
//     period: 'January 2020 – September 2023',
//     responsibilities: [
//       'Monitored security events using Splunk and ELK Stack, reducing incident response time by 35%.',
//       'Conducted vulnerability assessments and penetration testing, identifying and remediating 50+ critical vulnerabilities.',
//       'Developed Python scripts to automate threat detection and incident response workflows, improving efficiency by 40%.',
//       'Implemented IAM policies in AWS and Azure, ensuring least-privilege access and compliance with security frameworks.',
//       'Led forensic investigations of security breaches, uncovering root causes and implementing preventive measures.',
//       'Collaborated with IT teams to design and enforce security policies aligned with NIST and ISO 27001 standards.',
//       'Performed threat intelligence analysis to identify emerging attack vectors and update defense strategies.',
//       'Configured and maintained firewalls, IDS/IPS systems, and endpoint protection tools across enterprise networks.',
//       'Provided training to junior analysts on security tools, best practices, and incident escalation procedures.',
//       'Generated detailed reports on security incidents, risk assessments, and compliance audits for stakeholders.',
//       'Secured cloud infrastructure by configuring VPCs, security groups, and encryption protocols for data protection.',
//     ],
//     technologies: [
//       'Splunk', 'ELK Stack', 'Python', 'PowerShell', 'AWS', 'Azure',
//       'Wireshark', 'Nmap', 'Metasploit', 'SIEM', 'IDS/IPS', 'IAM'
//     ],
//   };

//   return (
//     <section id="experience" className="py-20 relative">
//       <div className="container mx-auto px-4">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-heading mb-4">
//             Work <span className="text-gradient">Experience</span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
//         </motion.div>

//         <div className="max-w-4xl mx-auto">
//           <div className="relative">
//             {/* Timeline Line */}
//             <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary" data-aos="fade-down" />

//             {/* Experience Card */}
//             <motion.div
//               data-aos="fade-left"
//               className="relative pl-24 pb-12"
//             >
//               {/* Timeline Dot */}
//               <div className="absolute left-4 top-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center ring-4 ring-background">
//                 <Briefcase className="w-4 h-4 text-white" />
//               </div>

//               <div className="glass rounded-2xl p-8 border border-border/50 hover:border-primary/50 transition-all">
//                 <div className="flex flex-wrap items-start justify-between mb-4">
//                   <div>
//                     <h3 className="text-2xl font-heading text-primary mb-1">
//                       {experience.title}
//                     </h3>
//                     <p className="text-xl font-medium text-foreground">{experience.company}</p>
//                   </div>
//                   <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mt-2 md:mt-0">
//                     {experience.period}
//                   </span>
//                 </div>

//                 <ul className="space-y-3 mb-6">
//                   {experience.responsibilities.map((item, index) => (
//                     <motion.li
//                       key={index}
//                       initial={{ opacity: 0, x: -20 }}
//                       whileInView={{ opacity: 1, x: 0 }}
//                       viewport={{ once: true }}
//                       transition={{ delay: index * 0.05 }}
//                       className="flex items-start space-x-3 text-muted-foreground"
//                     >
//                       <span className="text-accent mt-1.5 flex-shrink-0">▸</span>
//                       <span>{item}</span>
//                     </motion.li>
//                   ))}
//                 </ul>

//                 <div className="flex flex-wrap gap-2">
//                   {experience.technologies.map((tech, index) => (
//                     <motion.span
//                       key={index}
//                       initial={{ opacity: 0, scale: 0.8 }}
//                       whileInView={{ opacity: 1, scale: 1 }}
//                       viewport={{ once: true }}
//                       transition={{ delay: index * 0.03 }}
//                       whileHover={{ scale: 1.1 }}
//                       className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm font-medium border border-border/50 hover:border-primary/50 hover:text-primary transition-all cursor-default"
//                     >
//                       {tech}
//                     </motion.span>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Experience;



































import { useEffect } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const experiences = [
    {
      title: "Software Engineer",
      company: "Jenius Bank",
      period: "Oct 2023 - Present",
      responsibilities: [
        "Engineered distributed Java 17 Spring Boot microservices using Spring Cloud service discovery and API Gateway routing, increasing payment processing capacity by 30%.",
        "Configured Apache Kafka event streaming pipelines to process transaction events, enabling reliable processing of 5M+ daily financial transactions.",
        "Designed versioned REST APIs and microservice service contracts using Spring MVC and Spring Security for scalable account and transaction services.",
        "Implemented OAuth2 and JWT security with API Gateway integration to secure service-to-service communication.",
        "Deployed containerized banking services using Docker and Kubernetes on AWS EKS, improving platform availability by 35%.",
        "Automated build and deployment workflows using Maven, GitHub Actions, and Terraform, reducing turnaround time by 40%."
      ],
      technologies: [
        "Java 17", "Spring Boot", "Kafka", "AWS EKS", "Terraform", "PostgreSQL", "Redis"
      ]
    },
    {
      title: "Java Full Stack Developer",
      company: "Capital-Soft Tech Inc",
      period: "May 2023 - Sep 2023",
      responsibilities: [
        "Developed procurement workflow services using Java 11, Spring Boot, and Hibernate, increasing invoice processing throughput by 30%.",
        "Built responsive procurement dashboards using Angular, React, and REST API integration patterns for real-time vendor management.",
        "Designed versioned REST and GraphQL APIs using Spring Data JPA, reducing redundant API calls and improving performance by 25%.",
        "Implemented event-driven messaging architecture using RabbitMQ and Apache Camel for asynchronous purchase order processing.",
        "Introduced automated integration testing using JUnit, Mockito, and Testcontainers, reducing production defects by 35%."
      ],
      technologies: [
        "Java 11", "Spring Boot", "React", "Angular", "RabbitMQ", "GraphQL", "Oracle SQL"
      ]
    },
    {
      title: "Associate Software Developer",
      company: "Innovation Technology Ecom",
      period: "Jan 2020 - Dec 2021",
      responsibilities: [
        "Developed insurance policy lifecycle services using Java and Spring Boot, improving processing efficiency and reducing release turnaround by 60%.",
        "Built Angular-based agent dashboards integrated with Spring Boot REST APIs for real-time policy tracking and claims updates.",
        "Integrated external underwriting and credit verification providers using Spring MVC REST APIs, reducing manual verification effort by 30%.",
        "Refactored legacy monolithic services into Spring Boot microservices following SOLID principles, improving modularity and deployment speed.",
        "Implemented asynchronous messaging using Google Cloud Pub/Sub for policy status updates between underwriting systems and agent portals."
      ],
      technologies: [
        "Java", "Spring Boot", "Angular", "MySQL", "Google Cloud", "Pub/Sub", "Hibernate"
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-background">
      {/* Interactive Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.03),transparent_40%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-primary font-semibold tracking-[0.3em] uppercase text-sm mb-4 block">Journey</span>
          <h2 className="text-5xl md:text-6xl font-heading mb-6 text-foreground">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1.5 bg-primary/10 mx-auto rounded-full relative overflow-hidden">
            <motion.div
              animate={{ x: [-100, 100] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-1/3 bg-primary rounded-full"
            />
          </div>
        </motion.div>

        <div className="max-w-5xl mx-auto relative px-4 md:px-0">
          {/* Central Timeline Line - Liquid Effect */}
          <div className="absolute left-[21px] md:left-1/2 top-0 bottom-0 w-1 bg-primary/10 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div
              style={{ height: "100%", originY: 0 }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "circOut" }}
              className="w-full bg-gradient-to-b from-primary via-accent to-primary"
            />
          </div>

          <div className="space-y-20">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex items-center justify-between md:justify-normal group ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Content Side */}
                <div className="w-full md:w-[45%]">
                  <div className="glass group-hover:bg-primary/5 rounded-[2.5rem] p-10 border border-primary/10 hover:border-primary/30 transition-all shadow-xl group-hover:shadow-primary/5">
                    <div className="flex flex-col mb-8">
                      <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2">{exp.period}</span>
                      <h3 className="text-3xl font-heading text-foreground mb-1 group-hover:text-primary transition-colors leading-tight">{exp.title}</h3>
                      <p className="text-xl font-medium text-muted-foreground/80">{exp.company}</p>
                    </div>

                    <ul className="space-y-4 mb-8">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start space-x-3 text-muted-foreground leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-sm font-light">{resp}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 rounded-xl glass bg-primary/5 border border-primary/10 text-xs font-medium text-foreground uppercase tracking-wider">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="absolute left-[-11px] md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-background border-4 border-primary/20 flex items-center justify-center z-10 group-hover:border-primary transition-colors shadow-glow">
                    <div className="w-4 h-4 rounded-full bg-primary group-hover:scale-150 transition-transform duration-500 shadow-glow" />
                  </div>
                  {/* Date label for desktop */}
                  {/* <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 whitespace-nowrap px-6 py-2 rounded-2xl glass border border-primary/10 font-heading text-sm text-foreground shadow-sm ${index % 2 === 0 ? "left-full translate-x-12" : "right-full -translate-x-12"
                    }`}>
                    {exp.period}
                  </div> */}
                </div>

                {/* Empty Side Placeholder for desktop */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
