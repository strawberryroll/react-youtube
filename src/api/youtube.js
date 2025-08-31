export default class Youtube {
    constructor(apiClient) {
        this.apiClient = apiClient;
    }

    async search(keyword) {
        return keyword ? this.#searchByKeyword(keyword) : this.#mostPopular();
    }

    async channelImageURL(id) {
        return this.apiClient
            .channels({ part: "snippet", id })
            .then((res) => res.data.items[0].snippet.thumbnails.default.url);
    }

    async relatedVideos(channelId) {
        return this.#related(channelId);
    }

    async #searchByKeyword(keyword) {
        return this.apiClient
            .search({
                part: "snippet",
                maxResults: "25",
                type: "video",
                q: keyword,
            })
            .then((res) => res.data.items)
            .then((items) =>
                items.map((item) => ({ ...item, id: item.id.videoId }))
            );
    }

    async #mostPopular() {
        return this.apiClient
            .videos({
                part: "snippet",
                chart: "mostPopular",
                maxResults: "25",
            })
            .then((res) => res.data.items);
    }

    async #related(channelId) {
        return this.apiClient
            .activities({
                part: "snippet",
                channelId: channelId,
                maxResults: "25",
            })
            .then((res) => res.data.items);
    }
}
