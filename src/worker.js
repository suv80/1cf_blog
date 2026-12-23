export default {
    async fetch(request, env) {
        try {
            return await env.ASSETS.fetch(request);
        } catch (e) {
            return new Response("404 - Page Not Found", {
                status: 404,
                headers: { "Content-Type": "text/plain; charset=utf-8" }
            });
        }
    }
};