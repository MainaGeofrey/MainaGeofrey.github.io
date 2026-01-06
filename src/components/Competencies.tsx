import { Database, Server, Workflow, MessageSquare, Layout, Container, Shield, Brain, Package } from 'lucide-react';

const competencies = [
  {
    icon: Server,
    title: 'Backend Engineering',
    description: 'Node.js & TypeScript expertise with ESM modules. RESTful API design with reusable controllers.',
    color: 'text-primary',
  },
  {
    icon: Database,
    title: 'Database Mastery',
    description: 'MySQL & PostgreSQL with transactional updates, dynamic filters, and optimized pagination.',
    color: 'text-primary',
  },
  {
    icon: Package,
    title: 'System Architecture',
    description: 'Modular, SOLID-compliant architecture with dependency injection and clean OOP design.',
    color: 'text-accent',
  },
  {
    icon: Workflow,
    title: 'ETL & Data Integration',
    description: 'Built ETL platforms for syncing and transforming data across multiple systems.',
    color: 'text-accent',
  },
  {
    icon: MessageSquare,
    title: 'Messaging Systems',
    description: 'SMS & notification platforms with multiple gateways, failover, and delivery tracking.',
    color: 'text-primary',
  },
  {
    icon: Layout,
    title: 'Frontend Development',
    description: 'Vue.js with Pinia state management, VueUse composables, and PWA support.',
    color: 'text-primary',
  },
  {
    icon: Container,
    title: 'DevOps & Containers',
    description: 'Optimized Dockerfiles, Kafka clusters, CI/CD integration, and scalable deployments.',
    color: 'text-accent',
  },
  {
    icon: Shield,
    title: 'Security & Auth',
    description: 'Google OAuth, Firebase auth, token workflows, and role-based access control.',
    color: 'text-primary',
  },
  {
    icon: Brain,
    title: 'AI & Automation',
    description: 'Integrated LangGraph and Ollama for analytics, insights, and automated processing.',
    color: 'text-accent',
  },
];

const Competencies = () => {
  return (
    <section id="competencies" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(270_60%_60%/0.05)_0%,transparent_50%)]" />
      
      <div className="container relative z-10 px-6">
        <div className="text-center mb-16">
          <code className="font-mono text-sm text-primary mb-4 block">{'// Core Competencies'}</code>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What I <span className="text-gradient">Build</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive skill set spanning backend systems, data pipelines, and modern infrastructure.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competencies.map((item, index) => (
            <div 
              key={item.title}
              className="group p-6 rounded-xl bg-card border border-border transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_30px_hsl(187_92%_52%/0.1)] card-shadow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competencies;
