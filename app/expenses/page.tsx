import Link from "next/link";
import DeleteExpense from "../components/DeleteButton";

async function getExpenses() {
  const res = await fetch("http://localhost:3000/api/expenses", {
    cache: "no-store",
  });
  const data = await res.json();
  const allPrice = data.reduce(
    (acc: number, expense: any) => acc + expense.amount,
    0,
  );
  return { data, allPrice };
}

export default async function page() {
  const { data, allPrice } = await getExpenses();

  return (
    <section className="max-w-7xl w-full px-10 mx-auto py-20">
      <div className="max-w-7xl w-full px-10 mx-auto">
        <div className="hero flex flex-col gap-4">
          <div className="head flex justify-between items-center gap-4">
            <h1 className="text-[38px] font-bold tracking-tight text-[#1B2420]">
              Expenses
            </h1>
            <Link
              href="/expenses/add"
              className="bg-[#204D3E] text-white rounded-xl px-5 py-3 font-semibold hover:bg-[#183D31] transition-colors flex items-center gap-2"
            >
              Add Expense
            </Link>
          </div>
          <div className="info bg-[#19332E] rounded-[24px] p-7">
            <p className="text-[16px] text-[#91B0A6]">All expenses.</p>
            <h1 className="text-[38px] font-bold text-[#EDF0ED] mt-1">
              {allPrice.toLocaleString()} so'm
            </h1>
          </div>
          <div className="main">
            <ExpensesList />
          </div>
        </div>
      </div>
    </section>
  );
}

async function ExpensesList() {
  const expenses = await getExpenses();

  return (
    <div className="expences-list flex flex-col gap-6">
      <form
        method="GET"
        action="/expenses"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
      >
        <input
          type="text"
          name="search"
          placeholder="Search expenses..."
          className="w-full bg-white border border-[#D5DBD6] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#204D3E]"
        />

        <select
          name="category"
          className="w-full bg-white border border-[#D5DBD6] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#204D3E]"
        >
          <option value="">All categories</option>
          <option value="Education">Education</option>
          <option value="Food">Food</option>
          <option value="Health">Health</option>
          <option value="Utilities">Utilities</option>
          <option value="Transport">Transport</option>
          <option value="Entertainment">Entertainment</option>
        </select>

        <input
          type="number"
          name="minPrice"
          placeholder="Min price"
          className="w-full bg-white border border-[#D5DBD6] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#204D3E]"
        />

        <input
          type="number"
          name="maxPrice"
          placeholder="Max price"
          className="w-full bg-white border border-[#D5DBD6] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#204D3E]"
        />

        <button
          type="submit"
          className="bg-[#204D3E] text-white rounded-xl px-5 py-3 font-semibold cursor-pointer hover:bg-[#183D31] transition-colors"
        >
          Search
        </button>
      </form>

      <div className="bg-white border border-[#D5DBD6] rounded-[20px] overflow-hidden divide-y divide-[#D5DBD6]">
        {expenses.data.map((expense: any) => (
          <div
            key={expense.id}
            className="expense-item flex items-center justify-between gap-4 px-5 py-5 hover:bg-[#F7F9F7] transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="size-11 shrink-0 bg-[#DDEDE5] text-[#204D3E] rounded-xl flex items-center justify-center font-bold text-lg">
                {expense.id}
              </div>

              <div>
                <h2 className="text-[16px] font-semibold text-[#1B2420]">
                  {expense.title}
                </h2>

                <p className="text-sm text-[#68766F] mt-1">
                  {expense.category} · {expense.date}
                </p>
              </div>
            </div>

            <p className="text-[18px] font-semibold text-[#1B2420] whitespace-nowrap">
              {expense.amount.toLocaleString()} so'm
            </p>
            <DeleteExpense id={expense.id} />
          </div>
        ))}

        {expenses.data.length === 0 && (
          <p className="text-center text-[#68766F] py-10">
            No expenses found.
          </p>
        )}
      </div>
    </div>
  );
}