import path from "path";
import fs from "fs/promises";
import slugify from "slugify";
import { Metadata } from "next";
import styles from "../../styles/Blog.module.css";

interface Artigo {
  id: number;
  titulo: string;
  autor: string;
  data: string;
  conteudo: string;
}

async function getArtigos(): Promise<Artigo[]> {
  const filePath = path.join(process.cwd(), "data", "artigos.json");
  const json = await fs.readFile(filePath, "utf-8");
  return JSON.parse(json);
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const artigos = await getArtigos();
  return artigos.map((artigo) => ({
    slug: slugify(artigo.titulo, { lower: true }),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const artigos = await getArtigos();
  const artigo = artigos.find(
    (art) => slugify(art.titulo, { lower: true }) === resolvedParams.slug
  );

  if (!artigo) {
    return {
      title: "Receita não encontrada",
      description: "A receita solicitada não foi encontrada.",
    };
  }

  return {
    title: artigo.titulo,
    description: `Receita de ${artigo.titulo} criada por ${artigo.autor}`,
  };
}

export default async function ArtigoPage({ params }: PageProps) {
  const resolvedParams = await params;
  const artigos = await getArtigos();
  const artigo = artigos.find(
    (art) => slugify(art.titulo, { lower: true }) === resolvedParams.slug
  );

  if (!artigo) {
    return <p className={styles.container}>Receita não encontrada.</p>;
  }

  return (
    <main className={styles.container}>
      <h1>{artigo.titulo}</h1>
      <p className={styles["article-meta"]}>
        Por {artigo.autor} - {artigo.data}
      </p>
      <article>{artigo.conteudo}</article>
    </main>
  );
}
