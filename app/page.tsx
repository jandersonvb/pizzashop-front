import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <text className="text-3xl text-amber-800">Olá, Mundo!</text>
      <Button variant="ghost">Teste do Button</Button>
    </div>
  );
}
