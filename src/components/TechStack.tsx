const technologies = {
  'Languages & Runtimes': ['TypeScript', 'Node.js', 'JavaScript', 'ESM'],
  'Databases': ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  'Message Queues': ['Kafka', 'RabbitMQ', 'Event-Driven'],
  'Frontend': ['Vue.js', 'Pinia', 'VueUse', 'PWA'],
  'DevOps': ['Docker', 'CI/CD', 'Kubernetes', 'Linux'],
  'Auth & Security': ['OAuth 2.0', 'Firebase', 'JWT', 'RBAC'],
  'AI Tools': ['LangGraph', 'Ollama', 'OpenAI API'],
};

const TechStack = () => {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(187_92%_52%/0.03)_0%,transparent_70%)]" />
      
      <div className="container relative z-10 px-6">
        <div className="text-center mb-16">
          <code className="font-mono text-sm text-primary mb-4 block">{'// Tech Stack'}</code>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tools of the <span className="text-gradient">Trade</span>
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {Object.entries(technologies).map(([category, techs], categoryIndex) => (
            <div 
              key={category}
              className="mb-8 last:mb-0"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-sm text-muted-foreground w-40 shrink-0">{category}</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="flex flex-wrap gap-3 pl-0 md:pl-44">
                {techs.map((tech, techIndex) => (
                  <span 
                    key={tech}
                    className="px-4 py-2 rounded-lg bg-card border border-border text-foreground font-medium text-sm transition-all hover:border-primary/50 hover:shadow-[0_0_15px_hsl(187_92%_52%/0.1)] cursor-default"
                    style={{ animationDelay: `${(categoryIndex * 4 + techIndex) * 0.05}s` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
