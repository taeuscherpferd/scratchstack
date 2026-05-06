import type { ReactNode } from "react";
import { IconButton } from "@/shared/components/IconButton";

type ToolButtonProps = {
  label: string;
  isActive?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
};

export const ToolButton = ({
  label,
  isActive = false,
  disabled = false,
  onClick,
  children,
}: ToolButtonProps) => {
  return (
    <IconButton disabled={disabled} isActive={isActive} label={label} onClick={onClick}>
      {children}
    </IconButton>
  );
};
