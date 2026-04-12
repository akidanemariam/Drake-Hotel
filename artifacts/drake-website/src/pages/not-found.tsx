import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center">
        <span className="text-8xl font-serif text-primary block mb-4">404</span>
        <h1 className="text-2xl font-serif text-white mb-4">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist.</p>
        <Link href="/">
          <button className="px-8 py-3 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors">
            Return Home
          </button>
        </Link>
      </div>
    </div>
  );
}
