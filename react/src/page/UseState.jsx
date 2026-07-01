import { useState } from "react";
import NameForm from "../components/NameForm";
import NameList from "../components/NameList";

const UseState = () => {
  const [name, setName] = useState([]);
  const [editName, setEditName] = useState(null);

  const addName = (value) => {

    if (value.trim() === "") return;

    if (editName !== null) {
      setName(prev => prev.map((item, index) =>
        index === editName ? value : item,
      ));
      setEditName(null);
    } else {
      setName(prev=>[...prev,value]);
    }
  };

  const nameUpdated = (index) => {
    setEditName(index);
  };

  const deleteName=(index)=>{
    setName(prev=>prev.filter((_,i)=> i!== index));
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex  justify-center px-4">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Name List
          </h1>
          
          <NameForm editValue={name[editName]} editNames={editName} addNames={addName} />

          <NameList names={name} editNames={nameUpdated} deleteNames={deleteName} />
          
        </div>
      </div>
    </>
  );
};

export default UseState;
