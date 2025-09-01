import React from "react";
import { useYoutubeApi } from "../context/YoutubeApiContext";
import { useQuery } from "@tanstack/react-query";
import VideoCard from "./VideoCard";

export default function RelatedPlaylists({ id }) {
    const { youtube } = useYoutubeApi();
    const {
        isLoading,
        error,
        data: videos,
    } = useQuery({
        queryKey: ["related", id],
        queryFn: async () => {
            return youtube.relatedVideos(id);
        },
        staleTime: 1000 * 60 * 5,
    });

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>error...</p>;

    return (
        <>
            {isLoading && <p>Loading...</p>}
            {error && <p>Something is wrong... {error.message}</p>}
            {videos && (
                <ul>
                    {videos.map((video) => (
                        <VideoCard key={video.id} video={video} type="list" />
                    ))}
                </ul>
            )}
        </>
    );
}
