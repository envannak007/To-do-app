import { useEffect, useState } from "react"

const NameForm = ({editNames,addNames,editValue}) => {
    const [input,setInput] = useState("");

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(()=>{

        if(editNames !== null){
            setInput(editValue);
        } else {
            setInput("");
        }

    },[editNames,editValue])

    const submit=(e)=>{
        e.preventDefault();
        if(!input.trim()) return;
        addNames(input);
        setInput("");
    }
  return (
    <>
    <form onSubmit={submit} className="flex gap-3">
            <input
              type="text"
              value={input}
              placeholder="Enter name"
              onChange={(e)=>setInput(e.target.value)}
              className="
              flex-1
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
              outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            />

            <button
              type="submit"
              className="
              bg-blue-600
              text-white
              px-5
              rounded-xl
              hover:bg-blue-700
              transition
              duration-300
            "
            >
              {editNames !== null ? "Update" : "Add"}
            </button>
          </form>
    </>
  )
}

export default NameForm