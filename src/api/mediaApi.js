import axios from "axios";

const unsplashKey = import.meta.env.VITE_UNSPLASH_KEY;
const pexelsKey = import.meta.env.VITE_PEXELS_KEY;



export const fetchPhotos = async (query, per_page, page) => {
    const res = await axios.get('https://api.unsplash.com/search/photos', {
        params: {
            query,
            per_page: 20,
            page: 1
        },
        headers: {
            Authorization: `Client-ID ${unsplashKey}`
        }
    })

    return res.data;
}


export const fetchVideos = async (query, per_page) => {
    const res = await axios.get('https://api.pexels.com/v1/videos/search', {
        params: {
            query,
            per_page: 15,
        },
        headers: {
            Authorization: `${pexelsKey}`,
        }
    })
    return res.data;
}