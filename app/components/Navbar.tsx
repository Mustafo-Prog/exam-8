import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="py-4 border-b border-b-gray-200">
      <div className="max-w-7xl w-full px-10 mx-auto">
        <div className="navbar__hero flex justify-between items-center">
          <div className="left">
            <Link href="/" className="">
              <p>auf</p>
            </Link>
          </div>
          <div className="right flex gap-7">
            <Link href="/">Home</Link>
            <Link href="/expenses">Expenses</Link>
            <Link href="/expenses/add">Add</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
