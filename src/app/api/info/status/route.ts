export async function GET() {
  return new Response(
    JSON.stringify({
      status: [
        { label: "Game Server", status: "online" },
        { label: "Data Server", status: "online" },
        { label: "Join Server", status: "offline" },
      ],
    }),
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}
