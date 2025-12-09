'use client';
import { fetchNickname } from "@/lib/api";
import Image from "next/image";
import { useEffect, useState } from "react";
import { postNickname } from "./postNickname/postNicknmae";

// Definindo o tipo correto para cada item da lista
type Nickname = {
  id: string;
  nicknames: string;
};

export default function Home() {
  const [nicknameList, setNicknameList] = useState<Nickname[]>([]);
  const [nicknameInput, setNicknameInput] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNickname()
      .then(setNicknameList)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async () => {
    try {
      const newNickname = await postNickname(nicknameInput);
      setNicknameList((prev) => [...prev, newNickname]); // adiciona o novo apelido à lista
      setNicknameInput('');
      alert(`Tu nickname fue agregado: ${nicknameInput}`);
    } catch (error) {
      console.error(error);
      alert('Error al agregar nickname');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            My Nickname
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting Next.js or more instructions? What is your Nickname?
          </p>
        </div>

        <input
          type="text"
          placeholder="Type nickname"
          value={nicknameInput}
          onChange={(e) => setNicknameInput(e.target.value)}
          style={{
            padding: '0.5rem',
            marginRight: '1rem',
            borderRadius: '1rem',
            border: '1px solid #ccc'
          }}
        />

        <button
          onClick={handleSubmit}
          className="mt-4 rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Mostrar Nickname
        </button>

        {/* Listas */}
        <div className="mt-8">
          <h1>Nicknames disponibles</h1>
          {loading ? (
            <p>Cargando...</p>
          ) : (
            <ul>
              {nicknameList.map((name) => (
                <li key={name.id}>{name.nicknames}</li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
