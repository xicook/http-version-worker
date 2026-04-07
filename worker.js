export default {
  async fetch(request) {
    return new Response(JSON.stringify({
      message: "grr dog",
      httpVersion: request.cf?.httpProtocol,
      ip: request.headers.get("CF-Connecting-IP"),
      userAgent: request.headers.get("user-agent")
    }, null, 2), {
      headers: { "content-type": "application/json" }
    });
  }
}
