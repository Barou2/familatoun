"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function PanierPage() {
  const {
    cart,
    totalPrice,
    totalItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  return (
    <main className="min-h-screen bg-[#f7f0e8] px-6 py-10 text-[#5f665c] md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-[#b28b52] hover:underline"
          >
            ← Retour à l’accueil
          </Link>

          <p className="text-sm font-semibold text-[#8a7655]">
            Articles: {totalItems}
          </p>
        </div>

        <header className="mb-10">
          <p className="text-sm uppercase tracking-[0.25em] text-[#b28b52]">
            Votre panier
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[#6e7567] md:text-4xl">
            Articles sélectionnés
          </h1>
        </header>

        {cart.length === 0 ? (
          <div className="rounded-[24px] border border-[#e5d6c0] bg-[#fffaf5] p-6 shadow-sm">
            <p className="text-base text-[#7d7566]">Votre panier est vide.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="rounded-[20px] border border-[#e5d6c0] bg-[#fffaf5] p-5 shadow-sm"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-[#697163]">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-sm text-[#7d7566]">
                      Catégorie: {item.category}
                    </p>
                    <p className="mt-1 text-sm text-[#7d7566]">
                      Prix unitaire: ${item.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="rounded-full border border-[#d6c2a1] px-3 py-1 text-sm font-semibold text-[#8a7655]"
                    >
                      -
                    </button>

                    <span className="min-w-6 text-center font-medium">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="rounded-full border border-[#d6c2a1] px-3 py-1 text-sm font-semibold text-[#8a7655]"
                    >
                      +
                    </button>
                  </div>

                  <div className="md:text-right">
                    <p className="text-lg font-semibold text-[#8b7550]">
                      ${item.price * item.quantity}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-2 text-sm font-medium text-red-600 hover:underline"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-[24px] border border-[#d6c2a1] bg-[#fbf6f0] p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold text-[#697163]">Total</p>
                <p className="text-2xl font-semibold text-[#b28b52]">
                  ${totalPrice}
                </p>
              </div>

              <Link
                href="/checkout"
                className="mt-6 inline-block rounded-full bg-[#b28b52] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Passer au paiement
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}