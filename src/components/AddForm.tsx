import { useState } from "react";

interface AddFormProps {
  onAdd: (name: string) => boolean;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const success = onAdd(name);

    if (success) {
      setName("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="ชื่ออุปกรณ์"
      />

      <button type="submit">เพิ่ม</button>
    </form>
  );
}
