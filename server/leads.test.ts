import assert from "node:assert/strict";
import { test } from "node:test";
import express from "express";
import { createServer } from "node:http";
import { registerRoutes } from "./routes";
import type { IStorage } from "./storage";
import type { InquiryResponse, InsertInquiry } from "@shared/schema";

test("lead API validates, persists return preference, and reports storage failures", async () => {
  const saved: InquiryResponse[] = [];
  let failStorage = false;
  const store: IStorage = {
    async createInquiry(input: InsertInquiry) {
      if (failStorage) throw new Error("Private database failure");
      const lead = {
        ...input,
        id: saved.length + 1,
        service: input.service ?? null,
        message: input.message ?? null,
        createdAt: new Date(),
      };
      saved.push(lead);
      return lead;
    },
    async getInquiries() { return saved; },
  };
  const app = express();
  app.use(express.json());
  const server = createServer(app);
  await registerRoutes(server, app, store);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const url = `http://127.0.0.1:${address.port}/api/leads`;
  const valid = {
    name: "  Paciente Teste  ",
    phone: "(11) 99999-9999",
    service: "Limpeza e Prevenção",
    period: "Manhã",
  };
  const send = (body: unknown) => fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  try {
    for (const invalid of [
      {},
      { ...valid, name: "Ana" },
      { ...valid, name: " ".repeat(10) },
      { ...valid, phone: "123" },
      { ...valid, phone: "(00) 99999-9999" },
      { ...valid, service: "Serviço inexistente" },
      { ...valid, period: "Noite" },
    ]) {
      assert.equal((await send(invalid)).status, 400);
    }
    assert.equal(saved.length, 0);
    const response = await send(valid);
    assert.equal(response.status, 201);
    const body = await response.json();
    assert.equal(body.name, "Paciente Teste");
    assert.equal(body.phone, "11999999999");
    assert.equal(saved[0].service, valid.service);
    assert.equal(saved[0].message, "Melhor período para retorno: Manhã");

    failStorage = true;
    const failed = await send(valid);
    assert.equal(failed.status, 500);
    assert.ok(!(await failed.text()).includes("Private database failure"));
    assert.equal(saved.length, 1);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
