export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 bg-[url('/food-pattern.png')] bg-repeat">
      <div className="max-w-md w-full space-y-8 bg-white/95 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 animate-fade-in relative z-10">
        {children}
      </div>
      {/* Optional overlay to make text more readable if a real background image is used */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-orange-500/5 pointer-events-none" />
    </div>
  );
}
