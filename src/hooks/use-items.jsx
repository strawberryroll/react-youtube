import React, { useEffect, useState } from "react";

export default function useItems({ keyword }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState();
    const [items, setItems] = useState([]);

    useEffect(() => {
        console.log("fetching...");
        console.log(`키워드: ${keyword}`);

        setLoading(true);
        setError(undefined);
        fetch(`/data/${keyword ? "keyword" : "popular"}.json`)
            .then((res) => res.json())
            .then((data) => {
                console.log("데이터를 받아옴");
                setItems(data.items);
            })
            .catch((e) => setError(`에러 발생: ${e.message}`))
            .finally(() => setLoading(false));
        return () => {
            console.log("깨끗하게 청소");
        };
    }, [keyword]);

    return [loading, error, items];
}
