"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function DiversPage() {
  const { addToCart, totalItems } = useCart();

  const products = [
    {
      id: "divers-nutella",
      name: "Nutella",
      price: 5,
      image: "/flyer.jpg",
      category: "Divers",
    },
    {
      id: "divers-mayonnaise",
      name: "Mayonnaise",
      price: 3,
      image: "/flyer.jpg",
      category: "Divers",
    },
    {
      id: "divers-ketchup",
      name: "Ketchup",
      price: 3,
      image: "/flyer.jpg",
      category: "Divers",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f0e8] px-6 py-10 text-[#5f665c] md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-[#b28b52] hover:underline"
          >
            ← Retour à l’accueil
          </Link>

          <Link
            href="/panier"
            className="rounded-full border border-[#d6c2a1] px-4 py-2 text-sm font-semibold text-[#8a7655]"
          >
            Panier ({totalItems})
          </Link>
        </div>

        <header className="mb-10">
          <p className="text-sm uppercase tracking-[0.25em] text-[#b28b52]">
            Catégorie
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[#6e7567] md:text-4xl">
            Produits divers
          </h1>
          <p className="mt-3 text-base leading-7 text-[#7d7566]">
            Découvrez notre sélection de produits du quotidien.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-[24px] border border-[#e5d6c0] bg-[#fffaf5] p-4 shadow-sm"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={500}
                height={350}
                className="h-56 w-full rounded-[18px] object-cover"
              />

              <h2 className="mt-4 text-xl font-semibold text-[#697163]">
                {product.name}
              </h2>

              <p className="mt-2 text-lg font-medium text-[#8b7550]">
                ${product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="mt-4 w-full rounded-full bg-[#b28b52] py-2 text-sm font-semibold text-white hover:opacity-90"
              >
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}