import { NextResponse } from "next/server";
import { getBooks, addBook } from "@/lib/books";
import { bookSchema } from "@/lib/validators";
import { verifyToken } from "@/lib/auth";

export async function GET() {
  try {
    const books = await getBooks();
    return NextResponse.json({ data: books });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Unable to read books." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Missing token" }, { status: 401 });
    }
    const token = authHeader.split(" ")[1]!;
    const payload = verifyToken(token);
    if (!payload || payload.role !== "admin") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = bookSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ message: "Invalid payload", issues: parsed.error.flatten() }, { status: 400 });
    }

    const book = await addBook(parsed.data);
    return NextResponse.json({ data: book }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Unable to save book." }, { status: 500 });
  }
}

