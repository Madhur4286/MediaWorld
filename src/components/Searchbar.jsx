import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/festures/searchSlice";

const Searchbar = () => {

    const [text, setText] = useState("")

    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(setQuery(text));
        setText("");
    }

    return (
        <div>
            <form className="flex p-10 pb-0 gap-5 bg-(--primar-bg-color)" onSubmit={(e) => handleSubmit(e)}>
                <input required type="text" placeholder="Search..." value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                    }}
                    className="w-full border-2 px-4 py-2 text-xl rounded outline-none "
                />
                <button className="active:scale-95 border-2 px-4 py-2 text-xl rounded cursor-pointer bg-emerald-800">Search</button>
            </form>
        </div>
    )
}

export default Searchbar
