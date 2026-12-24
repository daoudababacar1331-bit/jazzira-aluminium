import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Appel } from "@/components/appel";
import { Cadre } from "@/components/cadre";
import { Video } from "@/components/video";
import { realisations } from "@/contenu/realisations";

type Props = { params: Promise<{ slug: string }> };
const trouver = (slug: string) => realisations.findIndex((r) => r.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = realisations[trouver((await params).slug)];
  if (!r) return {};
  return { title: r.titre, description: r.texte.slice(0, 155), alternates: { canonical: `/realisations/${r.slug}` } };
}

export default async function Fiche({ params }: Props) {
  const i = trouver((await params).slug);
  const r = realisations[i];
  if (!r) notFound();
  const [premiere, ...autres] = r.photos;
  const suivante = realisations[(i + 1) % realisations.length]!;
  const large = premiere!.l > premiere!.h;

  return (
    <>
      <article className="projet">
        <header className="projet__tete" data-large={large}>
          <div>
            <Link href="/realisations" className="lien">Toutes les réalisations</Link>
            <h1>{r.titre}</h1>
            <p>{r.texte}</p>
            <dl>
              <dt>Type de lieu</dt>
              <dd>{r.type}</dd>
              <dt>Ouvrages</dt>
              <dd>{r.travaux.join(", ")}</dd>
            </dl>
          </div>
          <Cadre>
            <Image src={premiere!.src} alt={premiere!.alt} width={premiere!.l} height={premiere!.h} preload quality={85} sizes="(max-width: 900px) 92vw, 760px" />
          </Cadre>
        </header>
        <div className="projet__suite">
          {r.video && <Video {...r.video} sizes="(max-width: 900px) 92vw, 480px" />}
          {autres.map((p) => (
            <Image key={p.src} src={p.src} alt={p.alt} width={p.l} height={p.h} sizes="(max-width: 900px) 92vw, 480px" />
          ))}
        </div>
        <Link href={`/realisations/${suivante.slug}`} className="projet__suivant">
          <span>Réalisation suivante</span>
          <strong>{suivante.titre}</strong>
        </Link>
      </article>
      <Appel />
    </>
  );
}
