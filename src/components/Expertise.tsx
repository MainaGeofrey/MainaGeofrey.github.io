const expertiseAreas = [
  {
    title: 'Payment & Infrastructure Systems',
    description: 'Designed and deployed infrastructure for critical payment platforms with Postgres, Kafka, MongoDB, and high-throughput message handling.',
    technologies: ['PostgreSQL', 'Kafka', 'MongoDB', 'Event-Driven'],
    accent: 'primary',
  },
  {
    title: 'ETL Platforms & Pipelines',
    description: 'Built ETL platforms for cross-system integrations, automated data flows, and pipeline orchestration with reliability and minimal overhead.',
    technologies: ['Data Sync', 'Transformations', 'Incremental Updates', 'Orchestration'],
    accent: 'accent',
  },
  {
    title: 'CRM & Product Systems',
    description: 'Developed CRM modules, loyalty systems, and payment platforms with dynamic filtering, view-based permissions, and activity logging.',
    technologies: ['CRM', 'Loyalty Systems', 'Access Control', 'Audit Logging'],
    accent: 'primary',
  },
  {
    title: 'Multi-Channel Notifications',
    description: 'Built notification systems spanning in-app, real-time, SMS, and email channels with robust state tracking and failover mechanisms.',
    technologies: ['SMS Gateway', 'Real-time', 'Email', 'State Tracking'],
    accent: 'accent',
  },
];

const Expertise = () => {
  return (
    <section id="expertise" className="py-24 relative bg-secondary/20">
      <div className="container px-6">
        <div className="text-center mb-16">
          <code className="font-mono text-sm text-primary mb-4 block">{'// Technical Expertise'}</code>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Production <span className="text-gradient-accent">Systems</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-world systems built for scale, reliability, and operational excellence.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {expertiseAreas.map((area, index) => (
            <div 
              key={area.title}
              className="relative p-8 rounded-2xl bg-card border border-border overflow-hidden group transition-all hover:border-primary/20"
            >
              {/* Subtle gradient overlay */}
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity ${
                area.accent === 'primary' ? 'bg-primary' : 'bg-accent'
              }`} />
              
              <div className="relative z-10">
                <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                <h3 className="text-2xl font-bold mt-2 mb-4 text-foreground">{area.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{area.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {area.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-secondary text-secondary-foreground border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
