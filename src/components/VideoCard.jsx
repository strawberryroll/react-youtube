import React from "react";
import { formatAgo } from "../util/date";
import { useNavigate } from "react-router-dom";

export default function VideoCard({ video }) {
    const { title, publishedAt, thumbnails, channelTitle } = video.snippet;
    const navigate = useNavigate();
    console.log(video);

    return (
        <li
            onClick={() =>
                navigate(`/videos/watch/${video.id}`, {
                    state: { video },
                })
            }
        >
            <img className="w-full" src={thumbnails.medium.url} alt={title} />
            <p className="font-semibold my-2 line-clamp-2">{title}</p>
            <p className="text-sm opacity-80">{channelTitle}</p>
            <h6 className="text-sm opacity-80">
                {formatAgo(publishedAt, "ko")}
            </h6>
        </li>
    );
}
