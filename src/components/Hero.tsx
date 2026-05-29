import * as React from 'react';
import { motion, useReducedMotion, Variants } from 'framer-motion';
import { Button } from './ui/button';
import { Download, Mail, Github, Linkedin } from 'lucide-react';

const iconPulse: Variants = {
  rest: { scale: 1, boxShadow: '0 0 0px #fff0' },
  hover: { scale: 1.18, boxShadow: '0 0 16px #38bdf8, 0 0 32px #818cf8' }
};

function useParallaxTilt() {
  const ref = React.useRef<HTMLAnchorElement>(null);
  const handleMouseMove = (e: React.MouseEvent) => {
    const card = ref.current;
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
    const card = ref.current;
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

const titles = [
  'Software Engineer',
  'Java Backend Developer',
  'Full Stack Developer',
  'Spring Boot Engineer',
  'Cloud Native Developer',
  'AI Solution Builder'
];

const metrics = [
  { value: '3+', label: 'Years Experience' },
  { value: '15+', label: 'Microservices' },
  { value: '200+', label: 'APIs Delivered' },
  { value: '5000+', label: 'Messages / Minute' },
  { value: '200+', label: 'Institutions' },
  { value: '12', label: 'Countries' },
  { value: '60%', label: 'Automation Improvement' }
];

const Hero3DBackground = () => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        background: 'linear-gradient(135deg, #0f172a 0%, #111827 45%, #0f172a 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradient 18s ease infinite',
        opacity: 0.82
      }}
    >
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `
      }} />
    </div>
  );
};

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const github = useParallaxTilt();
  const linkedin = useParallaxTilt();
  const mail = useParallaxTilt();
  const download = useParallaxTilt();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [charIndex, setCharIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    if (shouldReduceMotion) return;
    const currentTitle = titles[activeIndex];
    const timeout = window.setTimeout(() => {
      if (isDeleting) {
        if (charIndex === 0) {
          setIsDeleting(false);
          setActiveIndex((prev) => (prev + 1) % titles.length);
        } else {
          setCharIndex((prev) => prev - 1);
        }
      } else {
        if (charIndex === currentTitle.length) {
          setIsDeleting(true);
        } else {
          setCharIndex((prev) => prev + 1);
        }
      }
    }, isDeleting ? 40 : charIndex === currentTitle.length ? 1200 : 80);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, charIndex, isDeleting, shouldReduceMotion]);

  const displayText = shouldReduceMotion ? titles[activeIndex] : titles[activeIndex].slice(0, charIndex);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Hero3DBackground />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.84 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
        className="absolute top-24 left-16 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.84 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="absolute bottom-24 right-16 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"
      />

      <div className="section-padding text-center z-10">
        <motion.div initial="hidden" animate="visible" variants={staggerVariants}>
          <motion.p className="text-muted-foreground text-lg mb-4" variants={fadeInVariant}>
            Hi, I'm
          </motion.p>

          <motion.h1
            className="text-6xl md:text-7xl font-bold mb-6"
            variants={fadeInVariant}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="gradient-text">Sahith Reddy</span>
            <br />
            <span className="text-foreground">Software Engineer</span>
          </motion.h1>

          <motion.div
            className="text-3xl md:text-4xl font-semibold mb-6 text-primary"
            variants={fadeInVariant}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span>{displayText}</span>
            <span className="ml-2 inline-block h-8 w-1 bg-primary animate-pulse" />
          </motion.div>

          <motion.p
            className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            variants={fadeInVariant}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Building enterprise applications, cloud platforms, and AI solutions with strong backend architecture, modern frontend experiences, and cloud-native deployments.
          </motion.p>

          <motion.div
            className="flex flex-col lg:flex-row items-center justify-center gap-4 mb-12"
            variants={fadeInVariant}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button
              onClick={() => scrollToSection('#projects')}
              className="bg-gradient-primary hover:bg-gradient-primary/90 text-primary-foreground px-8 py-3 text-lg font-medium glow-box transition-all duration-300"
            >
              View Projects
            </Button>
            <Button
              onClick={() => scrollToSection('#resume')}
              variant="outline"
              className="border-primary/30 text-foreground hover:bg-primary/10 px-8 py-3 text-lg font-medium transition-all duration-300"
            >
              Download Resume
            </Button>
            <Button
              onClick={() => window.open('https://github.com/sahithraeddy512', '_blank')}
              variant="outline"
              className="border-primary/30 text-foreground hover:bg-primary/10 px-8 py-3 text-lg font-medium transition-all duration-300"
            >
              GitHub
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-12">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                variants={fadeInVariant}
                transition={{ duration: 0.7, delay: 0.1 * index }}
                className="rounded-3xl border border-primary/20 bg-card/80 p-6 shadow-lg"
              >
                <p className="text-3xl font-bold text-foreground mb-2">{metric.value}</p>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-5">
            <motion.a
              ref={github.ref}
              onMouseMove={github.handleMouseMove}
              onMouseLeave={github.handleMouseLeave}
              variants={iconPulse}
              initial="rest"
              whileHover="hover"
              href="https://github.com/sahithraeddy512"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors p-3 hover:bg-primary/10 rounded-full"
            >
              <Github className="h-6 w-6" />
            </motion.a>
            <motion.a
              ref={linkedin.ref}
              onMouseMove={linkedin.handleMouseMove}
              onMouseLeave={linkedin.handleMouseLeave}
              variants={iconPulse}
              initial="rest"
              whileHover="hover"
              href="https://www.linkedin.com/in/sahith-reddy-janga-82a1aa211"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors p-3 hover:bg-primary/10 rounded-full"
            >
              <Linkedin className="h-6 w-6" />
            </motion.a>
            <motion.a
              ref={mail.ref}
              onMouseMove={mail.handleMouseMove}
              onMouseLeave={mail.handleMouseLeave}
              variants={iconPulse}
              initial="rest"
              whileHover="hover"
              href="mailto:jangasahithreddy512@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors p-3 hover:bg-primary/10 rounded-full"
            >
              <Mail className="h-6 w-6" />
            </motion.a>
            <motion.a
              ref={download.ref}
              onMouseMove={download.handleMouseMove}
              onMouseLeave={download.handleMouseLeave}
              variants={iconPulse}
              initial="rest"
              whileHover="hover"
              href="/Sahith_fullstack_resume.pdf"
              download
              className="text-muted-foreground hover:text-primary transition-colors p-3 hover:bg-primary/10 rounded-full"
            >
              <Download className="h-6 w-6" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
