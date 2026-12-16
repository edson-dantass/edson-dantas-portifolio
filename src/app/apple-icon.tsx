import { ImageResponse } from "next/og";

// Ícone para a tela inicial do iPhone: hexágono azul com as iniciais, como o favicon.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a7fd1", color: "white", fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>
        ED
      </div>
    ),
    size,
  );
}
