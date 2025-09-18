import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();
  // TODO: validar, criar magic-link, etc.
  // Simulação de sucesso:
  return NextResponse.json({ ok: true, email });
}
