const API_URL = "https://jsonplaceholder.typicode.com/posts";

async function getPosts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("API Error");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Error:", error);
        return [];
    }
}

export { getPosts };
