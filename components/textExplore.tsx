import React from "react";

type CustomContextMenuProps = {
  visible: boolean;
  top: number;
  left: number;
  onOptionClick: () => void;
};

const CustomContextMenu: React.FC<CustomContextMenuProps> = ({
  visible,
  top,
  left,
  onOptionClick,
}) => {
  if (!visible) return null;

  return (
    <div
      className="menu"
      style={{
        display: "block",
        position: "absolute",
        top: `${top}px`,
        left: `${left}px`,
      }}
    >
      <div className="menu-option" onClick={onOptionClick}>
        Explore
      </div>
    </div>
  );
};

export default CustomContextMenu;
