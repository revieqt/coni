import { useEffect, useRef, useState } from "react";
import "./App.css";
import iconImg from "./assets/icon.jfif";

const TEXT = "ICON";

function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pixels, setPixels] = useState<number[]>([]);
  const [cols, setCols] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const img = new Image();
    img.src = iconImg;

    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d")!;

      const size = window.innerWidth < 600 ? 70 : 100;
      canvas.width = size;
      canvas.height = size;
      setCols(size);

      ctx.drawImage(img, 0, 0, size, size);
      const imageData = ctx.getImageData(0, 0, size, size).data;

      const data: number[] = [];
      for (let i = 0; i < imageData.length; i += 4) {
        const r = imageData[i];
        const g = imageData[i + 1];
        const b = imageData[i + 2];
        data.push((r + g + b) / 3);
      }

      setPixels(data);
      setLoading(false);
    };
  }, []);

  return (
    <div className="container">
      <canvas ref={canvasRef} className="hidden-canvas" />

      {loading && (
        <div className="loading-overlay">
          <div className="heart-loader">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p>Please wait, my love</p>
        </div>
      )}

      {!loading && (
        <div
          className="portrait"
          style={{
            gridTemplateColumns: `repeat(${cols}, 1ch)`,
          }}
        >
          {pixels.map((value, i) => {
            const char = TEXT[i % TEXT.length];
            const shade = Math.floor(value);

            return (
              <span
                key={i}
                className="char"
                style={{
                  color: `rgb(${shade}, ${shade}, ${shade})`,
                }}
              >
                {char}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
