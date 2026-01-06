import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(187_92%_52%/0.08)_0%,transparent_50%)]" />
      
      <div className="container relative z-10 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <code className="font-mono text-sm text-primary mb-4 block">{'// Let\'s Connect'}</code>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Interested in working together or have a project in mind? 
            I'm always open to discussing new opportunities and ideas.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a 
              href="mailto:your.email@example.com"
              className="group flex items-center gap-3 px-6 py-4 rounded-xl bg-card border border-border transition-all hover:border-primary/30 hover:shadow-[0_0_30px_hsl(187_92%_52%/0.15)]"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">your.email@example.com</span>
              <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
          
          <div className="flex justify-center gap-6">
            <a 
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center transition-all hover:border-primary/50 hover:shadow-[0_0_20px_hsl(187_92%_52%/0.2)]"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center transition-all hover:border-primary/50 hover:shadow-[0_0_20px_hsl(187_92%_52%/0.2)]"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
