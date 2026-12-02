import { ImageResponse } from "next/og";

// Home-screen icon for iPhone/iPad (180x180 PNG), drawn from the Haven mark.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#4a3426" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <g fill="none" stroke="#fbf4ec" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 14.5 16 7.5l9 7" />
            <path d="M11 13.5V24M21 13.5V24M11 18.75h10" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
