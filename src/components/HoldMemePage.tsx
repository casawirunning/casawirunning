export default function HoldMemePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#09090b] text-zinc-100 flex items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(239,68,68,0.18),transparent_42%),radial-gradient(circle_at_80%_80%,rgba(204,255,0,0.12),transparent_40%)]"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center gap-8 sm:gap-10 text-center">
        <div className="w-full max-w-3xl aspect-video rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/4ZkngqhDTxk"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <h1 className="font-display font-black tracking-tight leading-[1.08] text-2xl sm:text-4xl md:text-5xl text-white max-w-4xl [overflow-wrap:anywhere] select-text">
          NSAB 3LIA F 5DH , AKBAR NSISIB HOUWA HADA{' '}
          <span className="text-[#ccff00]">M MUHAHAHAHAHAHAHA,</span>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-4xl items-center">
          <figure className="rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:-rotate-1 hover:rotate-0 transition-transform duration-300">
            <img
              src="/assets/aistudio/image_cc69f6d9.png"
              alt="Meme 1"
              className="w-full h-auto max-h-[380px] object-contain mx-auto block"
            />
          </figure>

          <figure className="rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:rotate-1 hover:rotate-0 transition-transform duration-300">
            <img
              src="/assets/aistudio/image_b2505eac.png"
              alt="Meme 2"
              className="w-full h-auto max-h-[380px] object-contain mx-auto block"
            />
          </figure>

          <figure className="rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:-rotate-1 hover:rotate-0 transition-transform duration-300">
            <img
              src="/assets/aistudio/image_66db6f23.png"
              alt="Meme 3"
              className="w-full h-auto max-h-[380px] object-contain mx-auto block"
            />
          </figure>
        </div>

        <p className="font-display text-lg sm:text-2xl font-bold text-zinc-100 bg-zinc-900/85 border border-zinc-800 px-6 py-4 rounded-xl shadow-lg max-w-2xl">
          7na kandwiw ghir bel fan wa siir 3awd lihom db
        </p>
      </div>
    </main>
  );
}
