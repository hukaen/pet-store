import { AnimalCard } from "./components/AnimalCard";

const API = "https://amitad-api.ace-orgil.workers.dev/animals";

export default async function Home() {
  const responsive = await fetch(API);
  const data = await responsive.json();
  console.log(data);

  return (
    <main className="bg-amber-50 h-screen flex flex-col items-center">
      <section className="w-[800px] mt-[40px] flex flex-col gap-4">
        <h1 className="text-[32px] font-bold">Amitnii delguur</h1>
        <div className="flex gap-4"></div>
        <h1 className="text-slate-400">амьтан</h1>

        <AnimalCard pets={data} />
      </section>
    </main>
  );
}
