function Header() {
  return (
    <header className="text-center py-8 md:py-12 bg-white/30 backdrop-blur-md border-b border-white/40">
      <h1 className="text-3xl md:text-5xl font-bold tracking-wide text-gray-900">
        Weather Today
      </h1>
      <p className="mt-2 text-sm md:text-base text-gray-700 tracking-widest uppercase">
        Real-time forecasts at your fingertips
      </p>
    </header>
  );
}

export default Header;