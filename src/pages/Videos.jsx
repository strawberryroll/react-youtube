import React from "react";
import { useParams } from "react-router-dom";
import useItems from "../hooks/use-items";

export default function Videos() {
    const { keyword } = useParams();
    const [loading, error, items] = useItems({ keyword });

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    console.log(items);

    return (
        <>
            <div>Videos {keyword ? `🔍 ${keyword}` : "🔥"}</div>

            {items.map((item) => (
                <p>{item.snippet.title}</p>
            ))}
        </>
    );
}
