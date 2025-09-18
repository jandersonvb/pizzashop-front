"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Pizza } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signInSchema, type SignInForm } from "@/lib/validations/auth";

async function signIn(payload: { email: string }) {
  const res = await fetch("/api/sign-in", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Invalid credentials");
  return res.json();
}

export default function SignInPage() {
  const searchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: searchParams.get("email") ?? "",
    },
  });

  const { mutateAsync: authenticate } = useMutation({ mutationFn: signIn });

  async function handleSignIn(data: SignInForm) {
    try {
      await authenticate({ email: data.email });

      toast.success("Enviamos um link de autenticação para o seu e-mail.", {
        action: {
          label: "Reenviar",
          onClick: () => handleSignIn(data),
        },
      });

      // opcional: redirecionar após envio
      // router.push("/(dashboard)");
    } catch {
      toast.error("Credenciais inválidas.");
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-red-50">
      <Button asChild className="absolute top-8 right-8" variant="ghost">
        <Link href="/sign-up">Novo estabelecimento</Link>
      </Button>

      <div className="flex w-[350px] flex-col gap-6">
        <div className="flex items-center justify-center">
          <Pizza className="h-10 w-10" />
        </div>

        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Acessar painel
          </h1>
          <p className="text-muted-foreground text-sm">
            Acompanhe suas vendas pelo painel do parceiro!
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit(handleSignIn)}>
          <div className="space-y-2">
            <Label htmlFor="email">Seu e-mail</Label>
            <Input
              id="email"
              type="email"
              className="rounded-md"
              {...register("email")}
            />
          </div>

          <Button
            variant="default"
            className="w-full rounded-md"
            disabled={isSubmitting}
          >
            Acessar painel
          </Button>
        </form>
      </div>
    </div>
  );
}
