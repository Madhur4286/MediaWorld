import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/festures/collectionSlice";

const ResultCard = ({ item }) => {

    const dispatch = useDispatch()

    const addToCollection = () => {
        dispatch(addCollection(item))
        dispatch(addedToast())
    }

    return (
        <div className="w-65 h-65 relative rounded-xl overflow-hidden">
            <div className="h-full">
                {item.type == 'photo' ? <img src={item.src} className="h-full w-full object-center object-cover" /> : ''}
                {item.type == 'video' ? <video src={item.src} autoPlay muted loop className="h-full w-full object-center object-cover" /> : ''}
            </div>
            <div id="bottom-img" className="w-full px-4 py-8 flex justify-between items-center gap-4 absolute bottom-0 text-white">
                <h2 className="text-lg font-semibold capitalize tracking-tight leading-tight truncate">{item.title}</h2>
                <button
                onClick={()=>{
                    addToCollection(item)
                }}
                className="bg-emerald-700 text-white rounded px-3 py-1 font-medium cursor-pointer active:scale-95">Save</button>
            </div>
        </div>
    )
}

export default ResultCard
