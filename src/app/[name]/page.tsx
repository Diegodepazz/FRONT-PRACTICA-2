import Link from "next/link";
import { getCountryByNameFullText } from "../lib/api/country";

type Props = {
  params: Promise<{ name: string }>;
};

export default async function CountryDetailPage({ params }: Props) {
  const { name } = await params;               
  const decodedName = decodeURIComponent(name);

  const country = await getCountryByNameFullText(decodedName);

  if (!country) {
    return (
      <main style={{ padding: 24 }}>
        <Link href="/">← Volver</Link>
        <h1>No encontrado</h1>
        <p>
          No se ha encontrado el país: <b>{decodedName}</b>
        </p>
      </main>
    );
  }

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "No disponible";

  const currencies = country.currencies
    ? Object.values(country.currencies).map((c) => c.name).join(", ")
    : "No disponible";

  const flag = country.flags?.png || country.flags?.svg;

  return (
    <main style={{ padding: 24 }}>
      <Link href="/">← Volver</Link>

      <h1 style={{ marginTop: 12 }}>{country.name.common}</h1>

      {flag ? (
        <img
          src={flag}
          alt={country.flags?.alt || `Bandera de ${country.name.common}`}
          width={260}
          style={{ borderRadius: 12, border: "1px solid #eee", marginTop: 12 }}
        />
      ) : null}

      <div style={{ marginTop: 16, lineHeight: 1.8 }}>
        <p><b>Nombre oficial:</b> {country.name.official}</p>
        <p><b>Capital:</b> {country.capital?.[0] ?? "No disponible"}</p>
        <p><b>Región:</b> {country.region ?? "No disponible"}</p>
        <p><b>Subregión:</b> {country.subregion ?? "No disponible"}</p>
        <p><b>Lenguajes:</b> {languages}</p>
        <p><b>Monedas:</b> {currencies}</p>
        <p><b>Población:</b> {new Intl.NumberFormat("es-ES").format(country.population)}</p>
      </div>
    </main>
  );
}