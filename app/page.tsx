"use client";

import { useEffect, useState } from "react";

type Post = {
  id: string;
  topic: string;
  caption: string;
  hashtags: string;
};

const templates = [
  (topic: string) =>
    `Acabei de experimentar ${topic} e o resultado foi melhor do que esperava. Vale a pena experimentar!`,
  (topic: string) =>
    `Dica rápida sobre ${topic}: começa pequeno e vai melhorando aos poucos. Funciona mesmo.`,
  (topic: string) =>
    `Hoje falei sobre ${topic} e muita gente perguntou como começar. Deixo aqui a versão simples.`,
];

const hashtagSets = [
  "#instagram #conteudo #dicas #portugal",
  "#reels #ideias #criatividade #socialmedia",
  "#aprendizado #progresso #rotina #motivacao",
];

export default function Home() {
  const [topic, setTopic] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [current, setCurrent] = useState<Post | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("ig-posts");
    if (saved) setPosts(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("ig-posts", JSON.stringify(posts));
  }, [posts]);

  const generate = () => {
    if (!topic.trim()) return;
    const caption = templates[Math.floor(Math.random() * templates.length)](topic);
    const hashtags = hashtagSets[Math.floor(Math.random() * hashtagSets.length)];
    const post: Post = {
      id: Date.now().toString(),
      topic,
      caption,
      hashtags,
    };
    setPosts([post, ...posts]);
    setCurrent(post);
    setTopic("");
  };

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Agente de Posts</h1>
      <p className="text-sm text-gray-500 mb-6">Gera legendas com base num tema</p>

      <div className="flex gap-2 mb-8">
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Tema do post (ex: produtividade)"
          className="flex-1 border px-3 py-2 rounded"
          onKeyDown={(e) => e.key === "Enter" && generate()}
        />
        <button onClick={generate} className="bg-black text-white px-4 py-2 rounded">
          Gerar
        </button>
      </div>

      {current && (
        <div className="bg-white border rounded-lg p-4 mb-8">
          <p className="whitespace-pre-line">{current.caption}</p>
          <p className="mt-3 text-blue-600 text-sm">{current.hashtags}</p>
        </div>
      )}

      <h2 className="font-medium mb-3">Histórico</h2>
      <div className="space-y-3">
        {posts.map((p) => (
          <button
            key={p.id}
            onClick={() => setCurrent(p)}
            className="w-full text-left bg-white border rounded p-3 text-sm hover:bg-gray-50"
          >
            <span className="font-medium">{p.topic}</span>
            <p className="text-gray-500 truncate">{p.caption}</p>
          </button>
        ))}
        {posts.length === 0 && <p className="text-gray-400 text-sm">Ainda não geraste nenhum post</p>}
      </div>
    </main>
  );
}
