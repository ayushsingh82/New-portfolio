import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// The tab icon: a white "A" on an orange tile.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ee6a1f", borderRadius: 14 }}>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <path fill="#fff" d="M26 11h12l15 42H42l-2.6-8H24.6L22 53H11ZM27.6 36h8.8L32 22Z" />
        </svg>
      </div>
    ),
    size,
  );
}
