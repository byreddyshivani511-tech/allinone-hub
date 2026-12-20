import { ImageResponse } from "next/og";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const requested = Number(searchParams.get("size")) || 512;
  const size = requested === 192 ? 192 : 512;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 45%, #db2777 100%)",
          fontSize: size * 0.55,
        }}
      >
        🌟
      </div>
    ),
    { width: size, height: size }
  );
}