import { useRef } from "react";
import type { CSSProperties } from "react";
import {
  useColorPalette,
  useSelectedColor,
  useSetColor,
  useSetColorPaletteColor,
} from "@/stores/drawingStore";
import styles from "@/features/drawing/components/ColorPicker.module.scss";

type SwatchStyle = CSSProperties & {
  "--swatch-color": string;
};

export const ColorPicker = () => {
  const colorPalette = useColorPalette();
  const selectedColor = useSelectedColor();
  const setColor = useSetColor();
  const setColorPaletteColor = useSetColorPaletteColor();
  const colorInputs = useRef<Array<HTMLInputElement | null>>([]);

  const handleSwatchClick = (color: string, index: number) => {
    if (selectedColor === color) {
      colorInputs.current[index]?.click();
      return;
    }

    setColor(color);
  };

  return (
    <div className={styles.group} aria-label="Stroke color">
      {colorPalette.map((color, index) => (
        <div className={styles.swatchWrapper} key={index}>
          <button
            aria-label={`Use ${color}`}
            className={`${styles.swatch} ${selectedColor === color ? styles.active : ""}`}
            onClick={() => handleSwatchClick(color, index)}
            style={{ "--swatch-color": color } as SwatchStyle}
            title={color}
            type="button"
          />
          <input
            aria-label={`Change ${color} swatch`}
            className={styles.colorInput}
            onChange={(event) => setColorPaletteColor(index, event.target.value)}
            ref={(input) => {
              colorInputs.current[index] = input;
            }}
            tabIndex={-1}
            type="color"
            value={color}
          />
        </div>
      ))}
    </div>
  );
};
