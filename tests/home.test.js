import { describe, expect, inject, it } from "vitest";

describe("Home", () => {
  it("retorna 200 e mostra 'Em Construção'", async () => {
    const response = await fetch(inject("baseUrl"));

    expect(response.status).toBe(200);
    expect(await response.text()).toMatch(/Em construção/i);
  });

  it("acessa a home sem verificar o resultado", async () => {
    await fetch(inject("baseUrl"));
  });

  it("retorna 404 para um endereço que não existe", async () => {
    const response = await fetch(
      `${inject("baseUrl")}/endereco-que-nao-existe`,
    );

    expect(response.status).toBe(404);
  });
});
