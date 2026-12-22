import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// The tab icon: an orange "A" with a Claude-style spark, on Claude's dark grey.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#262624" }}>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <path d="M7 59 32 6l25 53" fill="none" stroke="#d97757" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 33v24M20 45h24M23.5 36.5l17 17M40.5 36.5l-17 17" stroke="#d97757" strokeWidth="4.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
