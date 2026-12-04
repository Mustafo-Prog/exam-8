
# 💰 Expense Management System

A simple and modern expense management application built with Next.js, TypeScript and Tailwind CSS.

The application helps users track their daily expenses, manage spending and organize expenses by category.

## 🚀 Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

## ✨ Features

- Modern and minimalistic interface
- Expense list
- Total expense calculation
- Add new expenses
- Delete expenses
- Search and filter interface
- Expense categories
- Automatic date generation
- Dynamic API routes
- CRUD API operations

## 📌 Project Status

Pagination is not implemented in this version of the project.

The main focus of this project is CRUD operations, API integration and expense management using the Next.js App Router.

## 📂 Expense Categories

- Education
- Food
- Health
- Utilities
- Transport
- Entertainment

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | Get all expenses |
| GET | `/api/expenses/[id]` | Get an expense by ID |
| POST | `/api/expenses` | Create a new expense |
| PATCH | `/api/expenses/[id]` | Update an expense |
| DELETE | `/api/expenses/[id]` | Delete an expense |

## 📦 Data Structure

```json
{
  "id": 1,
  "title": "Birthday gift",
  "amount": 220000,
  "category": "Entertainment",
  "date": "2026-11-29"
}
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Mustafo-Prog/exam-8.git
cd exam-8
```

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open http://localhost:3000 in your browser.

## 💾 Data Storage

The application uses a temporary array stored in server memory instead of an external database.

Data may be reset when the server restarts.

## 🎯 Project Purpose

This project was developed as a final practical exam to demonstrate knowledge of:

- Next.js App Router
- TypeScript
- Dynamic Routing
- REST API
- CRUD Operations
- Fetch API
- Server and Client Components
- Tailwind CSS

## 👨‍💻 Author

**Mustafo-Prog**

GitHub: [@Mustafo-Prog](https://github.com/Mustafo-Prog)

---

Built with Next.js and TypeScript.
