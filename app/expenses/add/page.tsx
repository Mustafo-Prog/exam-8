"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent } from "react";

export default function Page() {
  const router = useRouter();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const expense = {
      id: Number(formData.get("id")),
      title: String(formData.get("title")),
      amount: Number(formData.get("amount")),
      category: String(formData.get("category")),
      date: new Date().toLocaleDateString("sv-SE"),
    };

    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expense),
    });

    if (res.ok) {
      router.push("/expenses");
      router.refresh();
    } else {
      const data = await res.json();
      alert(data.message || "Failed to add expense");
    }
  }

  return (
    <section className="max-w-[650px] w-full px-5 mx-auto py-12">
      <div className="hero mb-6">
        <h1 className="text-[38px] font-bold tracking-tight text-[#1B2420]">
          Add Expense
        </h1>

        <p className="text-[#68766F] mt-1">
          Add a new expense to your list.
        </p>
      </div>

      <div className="main bg-white border border-[#D5DBD6] rounded-[24px] p-7">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="text-sm font-semibold">ID</label>

          <input
            type="number"
            name="id"
            placeholder="Enter expense ID"
            min="1"
            required
            className="w-full border border-[#D5DBD6] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#204D3E]"
          />

          <label className="text-sm font-semibold">Title</label>

          <input
            type="text"
            name="title"
            placeholder="Enter expense title"
            required
            className="w-full border border-[#D5DBD6] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#204D3E]"
          />

          <label className="text-sm font-semibold">Amount</label>

          <input
            type="number"
            name="amount"
            placeholder="Enter amount"
            min="1"
            required
            className="w-full border border-[#D5DBD6] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#204D3E]"
          />

          <label className="text-sm font-semibold">Category</label>

          <select
            name="category"
            required
            className="w-full border border-[#D5DBD6] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#204D3E]"
          >
            <option value="">Select category</option>
            <option value="Education">Education</option>
            <option value="Food">Food</option>
            <option value="Health">Health</option>
            <option value="Utilities">Utilities</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
          </select>

          <button
            type="submit"
            className="bg-[#204D3E] text-white font-semibold py-3 rounded-xl hover:bg-[#1A3F32] transition-colors cursor-pointer mt-2"
          >
            Add Expense
          </button>

          <Link
            href="/expenses"
            className="text-center text-sm text-[#68766F] hover:text-[#204D3E]"
          >
            Back to expenses
          </Link>
        </form>
      </div>
    </section>
  );
}