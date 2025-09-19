import { redirect } from "next/navigation";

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
      {redirect("/sign-in")}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
