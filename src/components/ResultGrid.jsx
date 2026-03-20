import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos, fetchVideos } from '../api/mediaApi'
import { setQuery, setLoading, setError, setResults } from '../redux/festures/searchSlice'
import { useEffect } from 'react';
import ResultCard from './ResultCard';


const ResultGrid = () => {

    const dispatch = useDispatch();
    const { query, activeTab, loading, results, error } = useSelector((store) => store.search);

    useEffect(() => {
        const getData = async () => {
            try {
                dispatch(setLoading())
                let data = [];
                if (activeTab == "photos") {
                    const res = await fetchPhotos(query);
                    data = res.results.map((item) => ({
                        id: item.id,
                        type: "photo",
                        title: item.alt_description,
                        thumbnail: item.urls.small,
                        src: item.urls.full
                    }))
                }
                if (activeTab == "videos") {
                    const res = await fetchVideos(query);
                    data = res.videos.map((item) => ({
                        id: item.id,
                        type: "video",
                        title: item.user.name || "video",
                        thumbnail: item.image,
                        src: item.video_files[0].link
                    }))
                }
                dispatch(setResults(data))
            } catch (err) {
                dispatch(setError(err))
            }
        }

        getData(query);
    }, [query, activeTab, dispatch])


    if (error) {
        return <h1>Error</h1>
    }
    if (loading) {
        return <h1>Loading.......</h1>
    }

    return (
        <div className="flex flex-wrap w-full gap-5 px-10 pb-8 overflow-auto justify-around">
            {results.map((item, idx) => {
                return <div key={idx}>
                    <ResultCard item={item} />
                </div>
            })}
        </div>
    )
}

export default ResultGrid
