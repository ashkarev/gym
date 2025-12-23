const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b border-white/10">
      <h1 className="text-2xl font-bold text-red-600">
        GYM<span className="text-white">AI</span>
      </h1>

      <div className="flex gap-6 text-gray-300 text-sm">
        <span className="cursor-pointer hover:text-white">Home</span>
        <span className="cursor-pointer hover:text-white">Plans</span>
        <span className="cursor-pointer hover:text-white">About</span>
      </div>
    </nav>
  );
};

export default Navbar;
