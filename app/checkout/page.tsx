"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cart, totalPrice } = useCart();
  const [paid, setPaid] = useState(false);

  return (
    <main className="min-h-screen bg-[#f7f0e8] px-6 py-10 text-[#5f665c] md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/panier"
            className="text-sm font-medium text-[#b28b52] hover:underline"
          >
            ← Retour au panier
          </Link>

          <p className="text-sm font-semibold text-[#8a7655]">
            Paiement
          </p>
        </div>

        <header className="mb-10">
          <p className="text-sm uppercase tracking-[0.25em] text-[#b28b52]">
            Checkout
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[#6e7567] md:text-4xl">
            Finaliser votre commande
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#7d7566]">
            Vérifiez votre panier puis effectuez le paiement à l’aide du QR code
            ou du code marchand de démonstration.
          </p>
        </header>

        {cart.length === 0 && !paid ? (
          <div className="rounded-[24px] border border-[#e5d6c0] bg-[#fffaf5] p-6 shadow-sm">
            <p className="text-base text-[#7d7566]">
              Votre panier est vide. Ajoutez des produits avant de passer au paiement.
            </p>

            <Link
              href="/"
              className="mt-4 inline-block rounded-full bg-[#b28b52] px-5 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              Retour à l’accueil
            </Link>
          </div>
        ) : paid ? (
          <div className="rounded-[24px] border border-[#d6c2a1] bg-[#fffaf5] p-8 text-center shadow-sm">
            <p className="text-sm uppercase tracking-[0.25em] text-[#b28b52]">
              Confirmation
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#6e7567]">
              Paiement signalé
            </h2>
            <p className="mt-4 text-base leading-7 text-[#7d7566]">
              Merci. Votre paiement a été marqué comme effectué.
              Dans une vraie version, cette étape serait suivie d’une vérification.
            </p>

            <Link
              href="/"
              className="mt-6 inline-block rounded-full bg-[#b28b52] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Retour à l’accueil
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[24px] border border-[#e5d6c0] bg-[#fffaf5] p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-[#697163]">
                Résumé de commande
              </h2>

              <div className="mt-6 space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b border-[#efe2d2] pb-3"
                  >
                    <div>
                      <p className="font-medium text-[#697163]">{item.name}</p>
                      <p className="text-sm text-[#7d7566]">
                        {item.category} · Quantité: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-[#8b7550]">
                      ${item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <p className="text-xl font-semibold text-[#697163]">Total</p>
                <p className="text-2xl font-semibold text-[#b28b52]">
                  ${totalPrice}
                </p>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#e5d6c0] bg-[#fbf6f0] p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-[#697163]">
                Paiement par code marchand
              </h2>

              <p className="mt-4 text-base leading-7 text-[#7d7566]">
                Scannez ce QR de démonstration ou utilisez le code marchand ci-dessous.
              </p>

              <div className="mt-6 flex justify-center">
                <Image
                  src="/demo-qr.png"
                  alt="QR code de démonstration"
                  width={260}
                  height={260}
                  className="rounded-[20px] border border-[#e5d6c0] bg-white p-3"
                />
              </div>

              <div className="mt-6 rounded-[18px] border border-dashed border-[#d6c2a1] bg-white p-4 text-center">
                <p className="text-sm uppercase tracking-[0.2em] text-[#b28b52]">
                  Code marchand démo
                </p>
                <p className="mt-2 text-xl font-semibold text-[#697163]">
                  FML-784205
                </p>
              </div>

              <button
                onClick={() => setPaid(true)}
                className="mt-6 w-full rounded-full bg-[#b28b52] py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                J’ai payé
              </button>

              <p className="mt-4 text-sm leading-6 text-[#8a7d69]">
                Ceci est une démonstration. Le paiement n’est pas encore vérifié automatiquement.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}