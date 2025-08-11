import Link from "next/link";
import path from "path";
import fs from "fs/promises";
import slugify from "slugify";
import styles from "./styles/Blog.module.css";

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

export default async function Home() {
  const artigos = await getArtigos();

  return (
    <main className={styles.container}>
      <h1>Receitas de Bolos</h1>
      <ul>
        {artigos.map((artigo) => {
          const slug = slugify(artigo.titulo, { lower: true });
          return (
            <li key={artigo.id}>
              <Link href={`/artigos/${slug}`}>
                {artigo.titulo} - {artigo.autor} ({artigo.data})
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
