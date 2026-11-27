
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const videos = [
  "IMG_2019.mp4",
  "Img 2964.mp4",
  "Img 3021.mp4",
  "Img 3070.mp4",
  "Img 3168.mp4",
  "Img 3603.mp4",
  "Img 4007.mp4",
];

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Header />

      <section className="px-6 pb-20 pt-36 md:px-8 md:pb-32 md:pt-48">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <p className="text-xs uppercase tracking-[0.55em] text-amber-400">
              ODALISCAS EVENTOS
            </p>

            <h1 className="mt-6 font-[family-name:var(--font-cormorant)] text-6xl md:text-8xl">
              Experiences
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg">
              A selection of our artistic productions and unique experiences.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 sm:grid-cols-2">
            {videos.map((video) => (
              <div
                key={video}
                className="overflow-hidden rounded-2xl border border-white/10 bg-black"
              >
                <video
                  className="aspect-[9/16] w-full object-contain"
                  controls
                  playsInline
                  preload="metadata"
                >
                  <source
                    src={`/media/portfolio/optimized/${encodeURIComponent(video)}`}
                    type="video/mp4"
                  />
                  Your browser does not support video playback.
                </video>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
