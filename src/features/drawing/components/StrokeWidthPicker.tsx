import { useSelectedWidth, useSetWidth } from "@/stores/drawingStore";
import styles from "@/features/drawing/components/StrokeWidthPicker.module.scss";

const widths = [
  { value: 3, className: "width3" },
  { value: 6, className: "width6" },
  { value: 10, className: "width10" },
  { value: 18, className: "width18" },
];

export const StrokeWidthPicker = () => {
  const selectedWidth = useSelectedWidth();
  const setWidth = useSetWidth();

  return (
    <div className={styles.group} aria-label="Stroke width">
      {widths.map((width) => (
        <button
          key={width.value}
          className={`${styles.widthButton} ${selectedWidth === width.value ? styles.active : ""}`}
          onClick={() => setWidth(width.value)}
          title={`${width.value}px`}
          type="button"
        >
          <span className={styles[width.className]} />
        </button>
      ))}
    </div>
  );
};
