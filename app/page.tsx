"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const { totalItems } = useCart();

  const featuredProducts = [
    {
      name: "Sac à main",
      category: "Femmes",
      price: "$35",
      image: "/flyer.jpg",
    },
    {
      name: "Parfum",
      category: "Beauté",
      price: "$25",
      image: "/flyer.jpg",
    },
    {
      name: "Sac enfant",
      category: "Enfants",
      price: "$28",
      image: "/flyer.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f0e8] text-[#5f665c]">
      <header className="border-b border-[#e4d4be] bg-[#fbf6f0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
  <div>
    <p className="text-xs uppercase tracking-[0.25em] text-[#b28b52]">
      Boutique
    </p>
    <h1 className="text-2xl font-semibold text-[#6e7567]">
      Familatoun
    </h1>
  </div>

  <div className="flex items-center gap-4">
    <nav className="hidden gap-8 text-sm font-medium text-[#7a715f] md:flex">
      <a href="#categories" className="transition hover:text-[#b28b52]">
        Catégories
      </a>
      <a href="#produits" className="transition hover:text-[#b28b52]">
        Produits
      </a>
      <a href="#affiche" className="transition hover:text-[#b28b52]">
        Affiche
      </a>
      <a href="#contact" className="transition hover:text-[#b28b52]">
        Contact
      </a>
    </nav>

    <Link
      href="/panier"
      className="rounded-full border border-[#d6c2a1] px-4 py-2 text-sm font-semibold text-[#8a7655] transition hover:bg-[#f3e9da]"
    >
      Panier ({totalItems})
    </Link>
  </div>
</div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-2 md:px-10 md:py-16">
        <div className="flex flex-col justify-center">
          <p className="text-sm uppercase tracking-[0.28em] text-[#b28b52]">
            Découvrez notre univers
          </p>

          <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#6b7367] md:text-5xl">
            Un bazar élégant pour femmes, enfants et produits du quotidien
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#7f7768] md:text-lg">
            Bienvenue chez Familatoun, une boutique inspirée d’un univers doux,
            raffiné et chaleureux. Découvrez nos accessoires, nos articles pour
            enfants et nos produits divers dans une ambiance chic et accessible.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#categories"
              className="rounded-full bg-[#b28b52] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Voir les catégories
            </a>

            <a
              href="#affiche"
              className="rounded-full border border-[#d6c2a1] px-6 py-3 text-sm font-semibold text-[#8a7655] transition hover:bg-[#f3e9da]"
            >
              Voir l’affiche
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="overflow-hidden rounded-[28px] border border-[#e5d6c0] bg-white shadow-md">
            <Image
              src="/flyer.jpg"
              alt="Affiche Familatoun"
              width={900}
              height={700}
              className="h-auto w-full max-w-xl object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section
        id="categories"
        className="mx-auto max-w-7xl px-6 py-6 md:px-10 md:py-10"
      >
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#b28b52]">
            Nos univers
          </p>
          <h3 className="mt-3 text-3xl font-semibold text-[#6e7567] md:text-4xl">
            Explorez nos catégories
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <CategoryCard
            title="Accessoires pour femmes"
            description="Sacs à main, lingeries, parfums, huiles, gommages et gloss."
            href="/femmes"
          />

          <CategoryCard
            title="Accessoires pour enfants"
            description="Habits, chaussures, sacs, barrettes, colliers, boucles et bracelets."
            href="/enfants"
          />

          <CategoryCard
            title="Produits divers"
            description="Nutella, mayonnaise, ketchup et autres produits du quotidien."
            href="/divers"
          />
        </div>
      </section>

      <section
        id="produits"
        className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14"
      >
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#b28b52]">
            Sélection
          </p>
          <h3 className="mt-3 text-3xl font-semibold text-[#6e7567] md:text-4xl">
            Produits en vedette
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <article
              key={product.name}
              className="overflow-hidden rounded-[24px] border border-[#e5d6c0] bg-[#fffaf5] shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <p className="text-sm text-[#b28b52]">{product.category}</p>
                <h4 className="mt-1 text-xl font-semibold text-[#697163]">
                  {product.name}
                </h4>
                <p className="mt-3 text-lg font-medium text-[#8b7550]">
                  {product.price}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="affiche"
        className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14"
      >
        <div className="rounded-[30px] border border-[#e3d2bc] bg-[#fbf6f0] p-6 md:p-10">
          <div className="mb-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-[#b28b52]">
              Notre identité
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-[#6e7567] md:text-4xl">
              L’affiche Familatoun
            </h3>
          </div>

          <div className="overflow-hidden rounded-[24px] border border-[#eadbc8] bg-white shadow-sm">
            <Image
              src="/flyer.jpg"
              alt="Flyer Familatoun"
              width={1200}
              height={900}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="mt-6 border-t border-[#e4d4be] bg-[#fbf6f0]"
      >
        <div className="mx-auto max-w-7xl px-6 py-8 text-center md:px-10">
          <h3 className="text-2xl font-semibold text-[#b28b52]">Contact</h3>
          <p className="mt-4 text-base text-[#6e7567]">
            minetoudiane99@gmail.com
          </p>
          <p className="mt-2 text-base text-[#6e7567]">+1 347-628-7360</p>
        </div>
      </footer>
    </main>
  );
}

function CategoryCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-[26px] border border-[#e5d6c0] bg-[#fffaf5] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex h-full flex-col">
        <div className="mb-4 inline-flex w-fit rounded-full bg-[#f3e7d6] px-4 py-1 text-sm font-medium text-[#a47c41]">
          Catégorie
        </div>

        <h4 className="text-2xl font-semibold text-[#697163]">{title}</h4>

        <p className="mt-4 flex-1 text-base leading-7 text-[#7d7566]">
          {description}
        </p>

        <div className="mt-6 text-sm font-semibold text-[#b28b52]">
          Voir les produits →
        </div>
      </div>
    </Link>
  );
}