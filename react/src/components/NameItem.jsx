const NameItem = ({ names, indexs, onEdit, onDelete }) => {
  return (
    <>
    
    <div
      className="
        flex 
        justify-between 
        items-center
        bg-white
        rounded-xl
        shadow-sm
        border
        px-5
        py-3
        hover:shadow-md
        transition
        duration-300
      "
    >
      
      {/* Name */}
      <div className="flex items-center gap-3">
        <span
          className="
            w-8
            h-8
            flex
            items-center
            justify-center
            bg-gray-100
            rounded-full
            text-gray-600
            font-semibold
          "
        >
          {indexs + 1}
        </span>

        <p className="text-gray-800 font-medium">{names}</p>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(indexs)}
          className="
            bg-blue-500
            hover:bg-blue-600
            text-white
            px-4
            py-2
            rounded-lg
            text-sm
            font-medium
            transition
          "
        >
          ✏️
        </button>

        <button
          onClick={() => onDelete(indexs)}
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-4
            py-2
            rounded-lg
            text-sm
            font-medium
            transition
          "
        >
          🗑
        </button>
      </div>
    </div>
    </>
  );
};

export default NameItem;
