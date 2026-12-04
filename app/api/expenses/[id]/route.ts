import { expenses } from "../data";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const expense: any = expenses.find((expense) => expense.id === Number(id));
  if (!expense) {
    return new Response(JSON.stringify({ message: "Expense not found" }), {
      status: 404,
    });
  }

  return new Response(JSON.stringify(expense));
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const body = await request.json();

  const expense = expenses.find((expense) => expense.id === Number(id));

  if (!expense) {
    return Response.json({ message: "Expense not found" }, { status: 404 });
  }

  expense.title = body.title;
  expense.amount = body.amount;
  expense.category = body.category;
  expense.date = body.date;

  return Response.json({
    message: "Expense updated",
    expense,
  });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const index = expenses.findIndex(
    (expense) => expense.id === Number(id)
  );

  if (index === -1) {
    return Response.json(
      { message: "Expense not found" },
      { status: 404 }
    );
  }

  expenses.splice(index, 1);

  return Response.json({
    message: "Expense deleted successfully",
  });
}