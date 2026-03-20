import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/festures/searchSlice";

const Tabs = () => {

    const tabs = ["photos", "videos", "gif"];
    const dispatch = useDispatch();

    const activeTab = useSelector((state) => state.search.activeTab);

    return (
        <div className="flex gap-10 p-10">
            {tabs.map((elem, idx) => {
                return (<button key={idx}
                    className={`${activeTab == elem ? 'bg-(--c3)' : 'bg-gray-800'}  px-4 py-2 rounded-md cursor-pointer uppercase active:scale-95`}
                    onClick={() => { dispatch(setActiveTab(elem)) }}
                >{elem}</button>)
            })}
        </div>
    )
}

export default Tabs
