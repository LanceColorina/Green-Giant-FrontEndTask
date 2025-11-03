import Image from "next/image";
import { FaDiscord, FaFacebook, FaGlobe } from "react-icons/fa";
interface Game {
  name: string;
  desc: string;
  opinion: string;
  img: string;
}

export default function Home() {
    const games: Game[] = [
    {
      name: "Warcraft III: Reforged",
      desc: "Classic strategy reborn with modern visuals.",
      opinion:
        "It was a childhood game that I only saw my uncles play. Finally experiencing the campaign and multiplayer is a trip I always kinda come back to everytime.",
      img: "/W3.png",
    },
    {
      name: "Valorant",
      desc: "Tactical hero shooter with high-stakes teamwork.",
      opinion:
        "this is my first ever competitive shooter game I have tried that really tested and forced me to improve my aiming skilzz.",
      img: "/valo.avif",
    },
    {
      name: "Mobile Legends",
      desc: "Fast-paced MOBA action on the go.",
      opinion:
        "ML is the mobile game that really took back the memories from Grade 7 until now. I've gained lots of friends and skins from playing this game MWEHEHEHE.",
      img: "/ML.png",
    },
    {
      name: "Warframe",
      desc: "Space ninja looter-shooter with endless customization.",
      opinion:
        "I guess playing warframe is my way of exposing myself to try out other games despite my lack of time.",
      img: "/warframe.png",
    },
    {
      name: "Expedition 33",
      desc: "A beautiful upcoming adventure I’m hyped for.",
      opinion:
        "NGL I was in it for the music because it was really baddass. I finished this game shell shocked at both the design, gameplay and the story.  \n No competition, my GOTY!!!",
      img: "/e33.jpg",
    },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-black via-zinc-900 to-black font-sans text-white">
      <main className="w-full max-w-6xl px-6 py-20">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            🎮 Lance’s Gaming Hub
          </h1>
          <p className="mt-4 text-zinc-400 text-lg">
            Here’s a peek at the worlds I’m currently exploring.
          </p>
        </header>

        {/* Games Section */}
        <div className="flex flex-col items-center gap-10">
          {/* Top Row - 3 Games */}
          <div className="flex flex-wrap justify-center gap-8">
            {games.slice(0, 3).map((game) => (
              <div
                key={game.name}
                className="relative flex flex-col items-center justify-center rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-purple-500 transition-all duration-300 p-6 shadow-lg hover:shadow-purple-500/20 group w-64"
              >
                <div className="relative w-28 h-28 mb-4">
                  <Image
                    src={game.img}
                    alt={game.name}
                    fill
                    className="object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h2 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors text-center">
                  {game.name}
                </h2>
                <p className="text-zinc-400 text-sm text-center mt-2">
                  {game.desc}
                </p>
                {/* Hover Modal (Pop-up effect) */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center 
                  opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 
                  backdrop-blur-md bg-black/80 
                  transition-all duration-500 ease-out 
                  p-6 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.4)] z-20">
                  <h3 className="text-2xl font-bold text-purple-400 mb-3 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]">
                    {game.name}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{game.opinion}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row - 2 Games (Centered) */}
          <div className="flex flex-wrap justify-center gap-8">
            {games.slice(3, 5).map((game) => (
              <div
                key={game.name}
                className="relative flex flex-col items-center justify-center rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-purple-500 transition-all duration-300 p-6 shadow-lg hover:shadow-purple-500/20 group w-64"
              >
                <div className="relative w-28 h-28 mb-4">
                  <Image
                    src={game.img}
                    alt={game.name}
                    fill
                    className="object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h2 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors text-center">
                  {game.name}
                </h2>
                <p className="text-zinc-400 text-sm text-center mt-2">
                  {game.desc}
                </p>
                {/* Hover Modal (Pop-up effect) */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center 
                  opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 
                  backdrop-blur-md bg-black/80 
                  transition-all duration-500 ease-out 
                  p-6 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.4)] z-20">
                  <h3 className="text-2xl font-bold text-purple-400 mb-3 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]">
                    {game.name}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{game.opinion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center text-zinc-600 text-sm">
          <p className="mb-3 text-zinc-400">
            💬 Want to team up or chat? Reach me on:
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-6">
            <a
              href="https://discordapp.com/users/913177788998094899"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 border border-zinc-700 hover:bg-purple-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] transition-all duration-300"
            >
              <FaDiscord className="text-xl" />
              <span className="font-medium">Discord</span>
            </a>

            <a
              href="https://www.facebook.com/lance.callos.3/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 border border-zinc-700 hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all duration-300"
            >
              <FaFacebook className="text-xl" />
              <span className="font-medium">Facebook</span>
            </a>
            <a
              href="https://colorina-resume.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 border border-zinc-700 hover:bg-emerald-600 hover:shadow-[0_0_20px_rgba(16,185,129,0.6)] transition-all duration-300"
            >
              <FaGlobe className="text-xl" />
              <span className="font-medium">Portfolio</span>
            </a>
          </div>

        </footer>
      </main>
    </div>
  );
}