import { useState, useEffect } from 'react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Software Engineer & Systems Architect';
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(187_92%_52%/0.08)_0%,transparent_50%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      
      <div className="container relative z-10 px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Terminal-style greeting */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-secondary/50 border border-border opacity-0 animate-fade-in-up">
            <span className="w-2 h-2 bg-green-400 rounded-full" />
            <code className="font-mono text-sm text-muted-foreground">~/portfolio</code>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 opacity-0 animate-fade-in-up stagger-1">
            <span className="text-foreground">Hi, I'm </span>
            <span className="text-gradient">Geofrey Maina</span>
          </h1>
          
          <div className="h-12 md:h-16 mb-8 opacity-0 animate-fade-in-up stagger-2">
            <p className="font-mono text-xl md:text-2xl text-muted-foreground">
              <span className="text-primary">{'> '}</span>
              {displayText}
              <span className="animate-terminal-blink text-primary">_</span>
            </p>
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed opacity-0 animate-fade-in-up stagger-3">
            Specializing in scalable backend systems, ETL platforms, and high-throughput infrastructure. 
            Building reliable, maintainable solutions with Node.js, PostgreSQL, Kafka, and MongoDB.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center opacity-0 animate-fade-in-up stagger-4">
            <a 
              href="#expertise" 
              className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold transition-all hover:scale-105 hover:shadow-[0_0_30px_hsl(187_92%_52%/0.4)]"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3 rounded-lg border border-border bg-secondary/50 text-foreground font-semibold transition-all hover:border-primary/50 hover:bg-secondary"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in-up stagger-5">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
