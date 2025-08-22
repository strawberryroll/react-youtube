import React from "react";
import { useParams } from "react-router-dom";

export default function Videos() {
    let { videoId } = useParams();
    return <div>Videos {videoId}</div>;
}
