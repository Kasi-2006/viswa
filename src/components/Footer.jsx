export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-glass-border mt-20 relative z-10">
      <div className="container mx-auto px-6">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Ruttala Kasi Viswanadh. All rights reserved.
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Designed with React, Tailwind CSS & Framer Motion
        </p>
      </div>
    </footer>
  );
}
