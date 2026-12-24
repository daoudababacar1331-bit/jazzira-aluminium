import assert from "node:assert/strict";
import { test } from "node:test";
import { normaliserTelephone, valider } from "../src/lib/devis/champs.ts";
import { creerJeton, verifierJeton } from "../src/lib/devis/jeton.ts";
import { autoriser } from "../src/lib/devis/limite.ts";
import { typeImage } from "../src/lib/devis/photo.ts";

const bon = { nom: "Awa Test", telephone: "77 000 00 00", email: "", ville: "Thiès", nature: "Volets roulants", message: "Deux volets pour un salon.\nMerci." };

test("téléphones", () => {
  assert.equal(normaliserTelephone("77 000 00 00"), "+221770000000");
  assert.equal(normaliserTelephone("00221 33 000 00 00"), "+221330000000");
  assert.equal(normaliserTelephone("+33 6 00 00 00 00"), "+33600000000");
  for (const faux of ["77 000", "abc", "+221 12 000 00 00", "770000000<script>", ""]) assert.equal(normaliserTelephone(faux), null, faux);
});

test("demande valide, message multiligne conservé", () => {
  const r = valider(bon);
  assert.ok(r.ok);
  assert.equal(r.devis.message, bon.message);
});

test("injection d'en-tête e-mail neutralisée", () => {
  const r = valider({ ...bon, ville: "Dakar\r\nBcc: x@y.sn" });
  assert.ok(r.ok);
  assert.ok(!/[\r\n]/.test(r.devis.ville));
  assert.ok(!valider({ ...bon, email: "a@b.sn\r\nBcc: c@d.sn" }).ok);
});

test("refus : longueurs, liste fermée, types inattendus", () => {
  assert.ok(!valider({ ...bon, message: "x".repeat(2001) }).ok);
  assert.ok(!valider({ ...bon, nom: "x".repeat(81) }).ok);
  assert.ok(!valider({ ...bon, nature: "Pirate" }).ok);
  assert.ok(!valider({ nom: {}, telephone: [], message: null }).ok);
});

test("jeton : signature, délai minimal, expiration", () => {
  const s = "s".repeat(32), t = 1_800_000_000_000, j = creerJeton(s, t);
  assert.equal(verifierJeton(j, s, t + 5000), "ok");
  assert.equal(verifierJeton(j, s, t + 500), "invalide");
  assert.equal(verifierJeton(j, s, t + 13 * 3_600_000), "expire");
  assert.equal(verifierJeton(j, "x".repeat(32), t + 5000), "invalide");
  assert.equal(verifierJeton(j.replace(/^\d/, "2"), s, t + 5000), "invalide");
  assert.equal(verifierJeton(null, s), "invalide");
});

test("débit : 8 demandes par heure et par adresse", async () => {
  const s = "s".repeat(32), t = 1_800_000_000_000;
  for (let i = 0; i < 8; i++) assert.equal(await autoriser("1.1.1.1", s, null, t), true);
  assert.equal(await autoriser("1.1.1.1", s, null, t), false);
  assert.equal(await autoriser("2.2.2.2", s, null, t), true);
  assert.equal(await autoriser("1.1.1.1", s, null, t + 3_600_000), true);
});

test("photos reconnues par signature, pas par extension", () => {
  const o = (...b: number[]) => new Uint8Array([...b, ...Array(12).fill(0)]);
  assert.equal(typeImage(o(0xff, 0xd8, 0xff))?.ext, "jpg");
  assert.equal(typeImage(new TextEncoder().encode("<svg onload=alert(1)>")), null);
  assert.equal(typeImage(new TextEncoder().encode("<?php echo 1; ?>....")), null);
  assert.equal(typeImage(o(0x47, 0x49, 0x46)), null);
});
