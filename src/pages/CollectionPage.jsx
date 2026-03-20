import { useDispatch, useSelector } from "react-redux"
import CollectionCard from "../components/CollectionCard"
import { clearCollection, clearedToast } from "../redux/festures/collectionSlice"

const CollectionPage = () => {

  const dispatch = useDispatch()
  const collection = useSelector(state => state.collection.items)

  const clear = () => {
    dispatch(clearCollection())
    dispatch(clearedToast())
  }

  return (
    <div className="px-10 py-8 overflow-auto ">
      {collection && collection.length > 0 ? <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-semibold">Your Collection ({collection.length})</h2>
        <button
          onClick={() => {
            clear()
          }}
          className="bg-red-700 text-white rounded-lg px-5 py-2 font-medium cursor-pointer active:scale-95">Clear Collection</button>
      </div> :
        <div className="flex w-full h-[70vh] items-center justify-center">
          <h3>No saved collection !!</h3>
        </div>
      }
      <div className="flex flex-wrap w-full gap-5 justify-start">
        {collection.map((item, idx) => {
          return <CollectionCard key={idx} item={item} />
        })
        }
      </div>
    </div>
  )
}

export default CollectionPage
