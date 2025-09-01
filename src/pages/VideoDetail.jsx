import React from "react";
import { useLocation } from "react-router-dom";
import VideoCard from "../components/VideoCard";
import ChannelInfo from "../components/ChannelInfo";
import RelatedPlaylists from "../components/RelatedPlaylists";

export default function VideoDetail() {
    // let { videoId } = useParams();
    const {
        state: { video },
    } = useLocation();
    const { title, channelTitle, description, channelId } = video.snippet;

    return (
        <section className="flex flex-col lg:flex-row">
            <article className="basis-4/6">
                <iframe
                    id="ytplayer"
                    type="text/html"
                    width="100%"
                    height="640"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    frameborder="0"
                    title={title}
                ></iframe>
                <div className="p-8">
                    <h2 className="font-bold text-xl">{title}</h2>
                    <ChannelInfo id={channelId} name={channelTitle} />
                    <pre className="whitespace-pre-wrap">{description}</pre>
                </div>
            </article>
            <section className="basis-2/6">
                <RelatedPlaylists id={channelId} />
            </section>
        </section>
    );
}
