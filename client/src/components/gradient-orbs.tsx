export function GradientOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Large purple orb - top right */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/30 dark:bg-purple-500/20 rounded-full blur-3xl animate-blob" />
      
      {/* Large blue orb - bottom left */}
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/30 dark:bg-blue-500/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
      
      {/* Medium pink orb - middle right */}
      <div className="absolute top-1/2 -right-20 w-72 h-72 bg-pink-500/20 dark:bg-pink-500/15 rounded-full blur-3xl animate-blob animation-delay-4000" />
      
      {/* Medium cyan orb - middle left */}
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-cyan-500/20 dark:bg-cyan-500/15 rounded-full blur-3xl animate-blob animation-delay-3000" />
      
      {/* Small accent orb - top left */}
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-violet-500/25 dark:bg-violet-500/18 rounded-full blur-3xl animate-blob animation-delay-1000" />
    </div>
  );
}
