// src/shared/components/ContextMenu.tsx
import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";

interface ContextMenuProps {
  items: { label: string; onClick: () => void }[];
  visible: boolean;
  position: { x: number; y: number };
  onClose: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
  items,
  visible,
  position,
  onClose,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (visible) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [visible, onClose]);

  if (!visible) {
    return null;
  }

  return ReactDOM.createPortal(
    <div
      ref={menuRef}
      className="absolute z-10 w-48 bg-white rounded-md shadow-lg"
      style={{ top: position.y, left: position.x }}
    >
      <ul className="py-1">
        {items.map((item, index) => (
          <li key={index}>
            <button
              onClick={() => {
                item.onClick();
                onClose();
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>,
    document.body
  );
};
