/** Identifie une image par sa signature binaire. Le nom et le type annoncés par le client ne sont pas fiables. */
export function typeImage(o: Uint8Array): { mime: string; ext: string } | null {
  if (o.length < 12) return null;
  const ascii = (a: number, b: number) => String.fromCharCode(...o.subarray(a, b));
  if (o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (o[0] === 0x89 && ascii(1, 4) === "PNG" && o[4] === 0x0d && o[5] === 0x0a && o[6] === 0x1a && o[7] === 0x0a)
    return { mime: "image/png", ext: "png" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { mime: "image/webp", ext: "webp" };
  return null;
}
