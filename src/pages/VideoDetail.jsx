import React from "react";
import { useLocation } from "react-router-dom";
import VideoCard from "../components/VideoCard";
import ChannelInfo from "../components/ChannelInfo";
import RelatedPlaylists from "../components/RelatedVideos";

export default function VideoDetail() {
    // let { videoId } = useParams();
    const {
        state: { video },
    } = useLocation();
    const { title, channelTitle, description, channelId } = video.snippet;

    return (
        <section className="flex">
            <article>
                <iframe
                    id="ytplayer"
                    type="text/html"
                    width="100%"
                    height="640"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    frameborder="0"
                ></iframe>
                <div>
                    <h2 className="font-bold text-xl my-5">{title}</h2>
                    <ChannelInfo id={channelId} name={channelTitle} />
                    <pre className="text-lg">{description}</pre>
                </div>
            </article>
            <section>
                <RelatedPlaylists id={channelId} />
            </section>
        </section>
    );
}
