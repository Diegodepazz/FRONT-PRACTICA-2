"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Country } from "./types";
import { getAllCountries } from "./lib/api/country";
import styles from "./page.module.css";

export default function HomePage() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        const data = await getAllCountries();
        setCountries(data);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return countries;

    return countries.filter((c) =>
      c.name.common.toLowerCase().includes(s)
    );
  }, [countries, search]);

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Países</h1>

      <input
        className={styles.search}
        type="text"
        placeholder="Buscar país (ej: Spain)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((country) => {
            const href = `/${encodeURIComponent(country.name.common)}`;
            const flag = country.flags?.png || country.flags?.svg;

            return (
              <Link key={country.name.common} href={href} className={styles.link}>
                <article className={styles.card}>
                  {flag ? (
                    <img
                      className={styles.flag}
                      src={flag}
                      alt={country.flags?.alt || `Bandera de ${country.name.common}`}
                    />
                  ) : null}

                  <h3 className={styles.countryName}>{country.name.common}</h3>
                  <p className={styles.population}>
                    Población: {new Intl.NumberFormat("es-ES").format(country.population)}
                  </p>
                </article>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}