import React from "react";
import { useParams } from "react-router-dom";

export default function Videos() {
    let { keyword } = useParams();

    return (
        <>
            {keyword ? (
                <span>Videos 🔍 {keyword}</span>
            ) : (
                <span>Videos 🔥</span>
            )}
        </>
    );
}
