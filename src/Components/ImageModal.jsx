const ImageModal = () => {
  return (
    <>

      <div className="fixed inset-0 bg-black/50 flex items-center justify-center hidden">
        <div className="bg-white p-4 rounded-lg w-80">
          <h4 className="font-semibold mb-2">Exercise / Food Image</h4>

         
          <img
            src="https://via.placeholder.com/300"
            alt="Generated"
            className="rounded"
          />

    

          <button className="mt-4 w-full border py-1 rounded">
            Close
          </button>
        </div>
      </div>
    </>
  );
};

export default ImageModal;
