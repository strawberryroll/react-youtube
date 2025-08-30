import React from "react";
import { formatAgo } from "../util/date";

export default function VideoCard({ video }) {
    const { title, publishedAt, thumbnails, channelTitle } = video.snippet;

    return (
        <li>
            <img className="w-full" src={thumbnails.medium.url} alt={title} />
            <p className="font-semibold my-2 line-clamp-2">{title}</p>
            <p className="text-sm opacity-80">{channelTitle}</p>
            <h6 className="text-sm opacity-80">
                {formatAgo(publishedAt, "ko")}
            </h6>
        </li>
    );
}
