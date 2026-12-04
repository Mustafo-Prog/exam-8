import { expenses } from "./data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  return new Response(JSON.stringify(expenses));
}


export async function POST(request: Request) {
  const { id, title, amount, category, date } = await request.json();
  expenses.push({ id, title, amount, category, date });
  return new Response(JSON.stringify({ message: "Expense added successfully" }), {
    status: 201,
  });
}