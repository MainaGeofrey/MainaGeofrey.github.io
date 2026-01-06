const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 border-t border-border">
      <div className="container px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} — Built with passion for clean code
          </p>
          <p className="font-mono text-xs text-muted-foreground/60">
            <span className="text-primary">const</span> status = <span className="text-green-400">"available"</span>;
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
