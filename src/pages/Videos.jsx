import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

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
            return fetch(`/videos/${keyword ? "search" : "popular"}.json`)
                .then((res) => res.json())
                .then((data) => data.items);
        },
        staleTime: 1000 * 60,
    });

    console.log(videos);

    return (
        <>
            <div>Videos {keyword ? `🔍 ${keyword}` : "🔥"}</div>
            {isLoading && <p>Loading...</p>}
            {error && <p>Something is wrong... {error}</p>}
            {videos && (
                <ul>
                    {videos.map((item) => (
                        <li key={item.id.videoId}>{item.snippet.title}</li>
                    ))}
                </ul>
            )}
        </>
    );
}
