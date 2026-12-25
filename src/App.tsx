import { useState } from "react";

import type { Equipment } from "./types";
import {
  listAvailable,
  borrowItem,
  returnItem,
  removeItem,
  addItem,
} from "./domain/borrowRules";

import { loadItems, saveItems } from "./data/store";
import { EquipmentList } from "./components/EquipmentList";
import { AddForm } from "./components/AddForm";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

// ผู้ยืมของแอปนี้
const USER_ID = "ก้อง";

export default function App() {
  // CP2: เก็บรายการอุปกรณ์
  const [items, setItems] = useState<Equipment[]>(loadItems);

  // CP3: เก็บข้อความแจ้งเตือน
  const [message, setMessage] = useState("");

  // CP4: ควบคุมการแสดงฟอร์ม
  const [open, setOpen] = useState(true);

  // CP4: ตั้งชื่อแท็บตามจำนวนอุปกรณ์ที่ว่าง
  useDocumentTitle(`ว่าง ${listAvailable(items).length} ชิ้น`);

  // CP2: ยืมอุปกรณ์
  function handleBorrow(id: number) {
    try {
      const next = borrowItem(items, id, USER_ID);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
    }
  }

  // CP2: คืนอุปกรณ์
  function handleReturn(id: number) {
    try {
      const next = returnItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
    }
  }

  // CP2: ลบอุปกรณ์
  function handleRemove(id: number) {
    try {
      const next = removeItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
    }
  }

  // CP3: เพิ่มอุปกรณ์
  function handleAdd(name: string): boolean {
    try {
      const next = addItem(items, name);
      setItems(next);
      saveItems(next);
      setMessage("");
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
      return false;
    }
  }

  const availableCount = listAvailable(items).length;

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      </p>

      {message && <p role="alert">{message}</p>}

      <button onClick={() => setOpen(!open)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {open && <AddForm onAdd={handleAdd} />}

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}
