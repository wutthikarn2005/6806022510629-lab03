import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({
  item,
  onBorrow,
  onReturn,
  onRemove,
}: RowProps) {
  const isAvailable = item.status === "available";

  return (
    <li className={isAvailable ? "row free" : "row busy"}>
      <span>
        {item.name} ·{" "}
        {isAvailable ? "ว่าง" : `${item.borrowedBy}ยืม`}
      </span>

      {isAvailable ? (
        <button onClick={() => onBorrow(item.id)}>
          ยืม
        </button>
      ) : (
        <button onClick={() => onReturn(item.id)}>
          คืน
        </button>
      )}

      <button onClick={() => onRemove(item.id)}>
        ลบ
      </button>
    </li>
  );
}
