"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton({ id }: { id: number }) {
  const router = useRouter();

  async function deleteExpense() {
    const res = await fetch(`/api/expenses/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    console.log(res.status, data);

    if (res.ok) {
      router.refresh();
    } else {
      alert(data.message);
    }
  }

  return (
    <button
      onClick={deleteExpense}
      className="text-red-500 bg-red-50 px-4 py-2 rounded-lg hover:bg-red-100 cursor-pointer"
    >
      Delete
    </button>
  );
}
