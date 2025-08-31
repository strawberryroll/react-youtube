import React from "react";
import { useYoutubeApi } from "../context/YoutubeApiContext";
import { useQuery } from "@tanstack/react-query";

export default function ChannelInfo({ id, name }) {
    const { youtube } = useYoutubeApi();
    const { data: url } = useQuery({
        queryKey: ["channel", id],
        queryFn: async () => {
            return youtube.channelImageURL(id);
        },
        staleTime: 1000 * 60,
    });

    return (
        <div>
            {url && <img src={url} alt={name} />}
            <p>{name}</p>
        </div>
    );
}
