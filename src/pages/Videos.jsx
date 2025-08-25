import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import VideoCard from "../components/VideoCard";
import axios from "axios";

export default function Videos() {
    const { keyword } = useParams();
    // const [loading, error, items] = useItems({ keyword });
    const {
        isLoading,
        error,
        data: videos,
    } = useQuery({
        queryKey: ["videos", keyword],
        queryFn: async () => {
            console.log("fetching...");
            return axios
                .get(`/videos/${keyword ? "search" : "popular"}.json`)
                .then((res) => {
                    console.log(`res: ${res}`);
                    return res.data.items;
                });
        },
        staleTime: 1000 * 60,
    });

    return (
        <>
            <div>Videos {keyword ? `🔍 ${keyword}` : "🔥"}</div>
            {isLoading && <p>Loading...</p>}
            {error && <p>Something is wrong... {error}</p>}
            {videos && (
                <ul>
                    {videos.map((video) => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </ul>
            )}
        </>
    );
}
