import { Button } from "@/components/ui/button";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PizzaShop",
    url: "https://pizzashop.com.br",
    logo: "https://pizzashop.com.br/logo.png",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-screen flex-col items-center justify-center py-2">
        <text className="text-3xl text-amber-800">Olá, Mundo!</text>
        <Button variant="ghost">Teste do Button</Button>
      </div>
    </>
  );
}
