import type { Equipment } from "../types";
import { EquipmentRow } from "./EquipmentRow";

interface ListProps {
  items: Equipment[];
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentList({
  items,
  onBorrow,
  onReturn,
  onRemove,
}: ListProps) {
  return (
    <ul>
      {items.map((item) => (
        <EquipmentRow
          key={item.id}
          item={item}
          onBorrow={onBorrow}
          onReturn={onReturn}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}
