import NameItem from "./NameItem";

const NameList = ({ names, editNames, deleteNames }) => {
  return (
    <>
      <div className="space-y-3">
        <div className="mb-6 mt-6">
          <h3 className="text-2xl font-bold text-gray-800">All Name</h3>

          <p className="text-gray-500 mt-1">Manage your name list</p>

          <div className="w-20 h-1 bg-blue-500 rounded mt-3"></div>
        </div>
        {names.map((name, index) => (
          <NameItem
            key={index}
            names={name}
            indexs={index}
            onEdit={editNames}
            onDelete={deleteNames}
          />
        ))}
      </div>
    </>
  );
};

export default NameList;
