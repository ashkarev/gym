const Loader = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-black"></div>

      {/* TODO: Replace with skeleton UI if needed */}
      {/* TODO: Show while AI is generating plan */}
    </div>
  );
};

export default Loader;
