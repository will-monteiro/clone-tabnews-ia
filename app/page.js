import { Suspense } from "react";
import ConfettiOnLoad from "./confetti";

export const dynamic = "force-dynamic";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(3000) },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const total = await getTotalContents();

  return (
    <p>
      {total !== null ? (
        <>
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </>
      ) : (
        "\u00a0"
      )}
    </p>
  );
}

export default function Home() {
  return (
    <main
      style={{
        display: "grid",
        placeContent: "center",
        gap: "0.5rem",
        minHeight: "100dvh",
        padding: "1rem",
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
      }}
    >
      <h1>Em manutenção</h1>
      <p>Estamos nesse exato momento reconstruindo o TabNews.</p>
      <Suspense fallback={<p>&nbsp;</p>}>
        <TotalContents />
      </Suspense>
      <p>
        <a href="https://www.tabnews.com.br" target="_blank" rel="noreferrer">
          Visite o TabNews oficial
        </a>
      </p>
      <ConfettiOnLoad />
    </main>
  );
}
