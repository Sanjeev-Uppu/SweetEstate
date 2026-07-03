import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-cream px-5 py-20 text-center">
      <div>
        <p className="font-serif text-xs uppercase tracking-[0.4em] text-gold-dark">404</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-maroon sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-ink/70">
          The page you’re looking for has moved or never existed.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-maroon px-7 py-3 text-sm font-medium text-cream hover:bg-maroon-dark"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
