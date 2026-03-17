const Footer = () => (
  <footer className="border-t border-border py-12 text-center relative overflow-hidden">
    <div className="glow-line mb-8" />
    <p className="text-muted-foreground text-sm font-body">
      Ellora Caves — A timeless monument to human creativity and spiritual harmony.
    </p>
    <p className="text-muted-foreground/50 text-xs font-body mt-2">
      © {new Date().getFullYear()} • Carved in Code
    </p>
  </footer>
);

export default Footer;
