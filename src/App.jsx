import React, { useEffect, useMemo, useRef, useState } from "react";

// ✅ Ella debe poner EXACTAMENTE esta fecha
const CORRECT_ANNIVERSARY = "2026-02-01";

// ✅ Duración de la canción: 3:46 = 226 segundos
const AUDIO_SECONDS = 226;

// ✅ Tus slides (asegúrate que las imágenes existan en /public o en la ruta correcta)
const slides = [
  { color: "#ff5ca8", phrase: "Te conocí en Chevrolet el 26 de diciembre de 2025… y desde ese momento supe que mi vida ya no iba a ser la misma.", photo: "1.png" },
  { color: "#8a7dff", phrase: "Te invité con nervios a comer… y me dijiste lo checamos jajaja… pero yo ya sabía que ese día iba a ser el primero de muchos momentos increíbles contigo.", photo: "2.png" },
  { color: "#57d2ff", phrase: "Yo supe que te gusté… pero lo que me rompió por dentro fue darme cuenta de cuánto me gustaste tú: sin esfuerzo, sin aviso, sin remedio.", photo: "3.png" },
  { color: "#ffd166", phrase: "Fue amor a primera vista… y no me da pena decirlo. Me da miedo que algún día dudes de lo real que es.", photo: "4.png" },
  { color: "#7CFFB2", phrase: "El primer beso no fue solo un beso… fue mi corazón firmando un contrato contigo sin leer letras chiquitas.", photo: "5.png" },
  { color: "#ff5ca8", phrase: "Nos queremos… y cuando digo “nos”, hablo de dos almas que se encontraron en el momento exacto en que ya no querían estar solas.", photo: "6.png" },
  { color: "#8a7dff", phrase: "Tú dices que eres mi patrona de juego… y sí. Porque contigo aprendí que el amor no se juega: se cuida, se honra, se elige diario.", photo: "7.png" },
  { color: "#57d2ff", phrase: "Tú dices que me estoy enculando… pero la verdad es que la que se está enamorando más eres tú… y yo lo veo cuando me miras y me besas y me dices que me quieres.", photo: "8.png" },
  { color: "#ffd166", phrase: "Siempre te voy a querer… no importa lo que pase, no importa lo que digan, no importa lo que sintamos en el camino. Mi amor por ti es incondicional y eterno.", photo: "9.png" },
  { color: "#7CFFB2", phrase: "Si algún día dudas… vuelve aquí y acuérdate: yo no llegué a tu vida por casualidad. Llegué para amarte bonito… y quedarme, para lograr todo lo que soñamos juntos.", photo: "10.png" },
  { color: "#7CFFB2", phrase: "Ane y Antonio", photo: "11.png" },
];

export default function RomanticSite() {
  // ===== Modal gate =====
  const [anniversaryDate, setAnniversaryDate] = useState("");
  const [dateError, setDateError] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);

  // ===== Player =====
  const [isPlaying, setIsPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [idx, setIdx] = useState(0);

  const audioRef = useRef(null);
  const timerRef = useRef(null);

  const current = slides[idx];
  const isCorrectDate = anniversaryDate === CORRECT_ANNIVERSARY;

  // ✅ Intervalo automático para que el total de slides dure 3:46
  // Ej: 226s / N slides
  const intervalMs = useMemo(() => {
    const ms = Math.floor((AUDIO_SECONDS * 1000) / Math.max(1, slides.length));
    // mínimo por si metes muchos slides
    return Math.max(1500, ms);
  }, []);

  const stopSlideshow = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const startSlideshow = () => {
    stopSlideshow();
    timerRef.current = setInterval(() => {
      setIdx((p) => (p + 1) % slides.length);
    }, intervalMs);
  };

  const handlePlay = async () => {
    if (!isUnlocked) return;

    try {
      const audio = audioRef.current;
      if (!audio) return;

      setEnded(false);
      await audio.play(); // ✅ requiere click
      setIsPlaying(true);
      startSlideshow();
    } catch (e) {
      console.error(e);
      alert("No se pudo reproducir el audio. Revisa la ruta del archivo.");
    }
  };

  const handlePause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
    stopSlideshow();
  };

  // Cuando termina el audio => TE QUIERO
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onEnded = () => {
      setEnded(true);
      setIsPlaying(false);
      stopSlideshow();
    };

    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, []);

  // Limpieza
  useEffect(() => {
    return () => stopSlideshow();
  }, []);

  // Si se desbloquea, resetea slide a 0
  useEffect(() => {
    if (isUnlocked) setIdx(0);
  }, [isUnlocked]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(1200px_800px_at_20%_10%,#2a0f2e_0%,transparent_55%),radial-gradient(900px_600px_at_80%_20%,#0d2a3a_0%,transparent_55%),linear-gradient(135deg,#0b0b12,#1a0f1f)] text-white">
      {/* ===== Modal (bloquea todo hasta que ponga la fecha bien) ===== */}
      {!isUnlocked && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur-xl p-5">
            <div className="text-center">
              <div className="text-2xl font-extrabold tracking-wide">ANE Y ANTONIO ❤️</div>
              <div className="mt-2 text-sm text-white/70">
                Para entrar, escribe nuestra fecha de aniversario.
              </div>
            </div>

            <div className="mt-5">
              <label className="text-xs text-white/70">Fecha (debe ser exacta)</label>
              <input
                type="date"
                value={anniversaryDate}
                onChange={(e) => {
                  const v = e.target.value;
                  setAnniversaryDate(v);

                  if (!v) {
                    setDateError("");
                    return;
                  }
                  if (v !== CORRECT_ANNIVERSARY) {
                    setDateError("Esa no es nuestra fecha 😳");
                    if (navigator.vibrate) navigator.vibrate(120);
                  } else {
                    setDateError("");
                  }
                }}
                className={[
                  "mt-2 w-full rounded-xl border px-3 py-2 text-sm outline-none bg-white/5",
                  isCorrectDate
                    ? "border-emerald-400/50 focus:border-emerald-400/70"
                    : "border-white/15 focus:border-pink-400/60",
                ].join(" ")}
              />

              {dateError && <div className="mt-2 text-xs text-red-300">{dateError}</div>}
              {isCorrectDate && <div className="mt-2 text-xs text-emerald-300">Correcto 💖</div>}

              <button
                disabled={!isCorrectDate}
                onClick={() => setIsUnlocked(true)}
                className={[
                  "mt-4 w-full rounded-xl px-4 py-2 border text-sm transition active:scale-[.99]",
                  isCorrectDate
                    ? "border-white/20 bg-white/10 hover:bg-white/15"
                    : "cursor-not-allowed border-white/10 bg-white/5 text-white/40",
                ].join(" ")}
              >
                Entrar ❤️
              </button>

{/*               <div className="mt-4 text-[11px] text-white/50 text-center">
                Pista: es <b>1 de febrero de 2026</b>.
              </div> */}
            </div>

            <div className="mt-5 text-center text-[11px] text-white/40 tracking-wider">
              Powered by SANHER
            </div>
          </div>
        </div>
      )}

      {/* ===== Contenido principal ===== */}
      <div className="w-full max-w-5xl rounded-3xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur-xl p-4 md:p-5">
        {/* Título arriba */}
        <div className="text-center mb-4">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide">ANE Y ANTONIO ❤️</h1>
        </div>

        {/* Header + controles */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-white/70">
            {ended ? "💖" : isPlaying ? "Reproduciendo…" : "Presiona Play para iniciar."}
            <span className="ml-2 text-white/40"></span>
          </div>

          {!ended && (
            <div className="flex gap-2 min-w-[260px] w-full sm:w-auto">
              <button
                onClick={handlePlay}
                disabled={isPlaying || !isUnlocked}
                className={[
                  "flex-1 rounded-xl px-4 py-2 border text-sm transition active:scale-[.99]",
                  isPlaying || !isUnlocked
                    ? "cursor-not-allowed border-white/10 bg-white/5 text-white/40"
                    : "border-pink-400/40 bg-pink-500/20 hover:bg-pink-500/25",
                ].join(" ")}
              >
                ▶ Play
              </button>

              <button
                onClick={handlePause}
                disabled={!isPlaying}
                className={[
                  "flex-1 rounded-xl px-4 py-2 border text-sm transition active:scale-[.99]",
                  !isPlaying
                    ? "cursor-not-allowed border-white/10 bg-white/5 text-white/40"
                    : "border-white/20 bg-white/10 hover:bg-white/15",
                ].join(" ")}
              >
                ⏸ Pausa
              </button>
            </div>
          )}
        </div>

        {/* Grid */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-[1.1fr_.9fr] gap-3">
          {/* Imagen */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/25 aspect-[16/10]">
            <img
              src={current.photo}
              alt="foto"
              className="w-full h-full object-cover scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute left-3 right-3 bottom-3 rounded-2xl border border-white/10 bg-black/35 p-3">
              <p className="text-base md:text-lg">{current.phrase}</p>
            </div>
          </div>

          {/* Panel derecho */}
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4 flex items-center justify-center">
            {ended ? (
              <div className="text-center py-10">
                <h2 className="text-4xl md:text-5xl font-extrabold">TE QUIERO ❤️</h2>
                <p className="mt-2 text-sm text-white/70">Gracias por existir 💖</p>
              </div>
            ) : (
              <div className="text-sm text-white/70 text-center">
                Cuando termine la canción… te sale algo bonito 💖
              </div>
            )}
          </div>
        </div>

        {/* Audio: ponlo en /public/audio.mp3 o cambia la ruta */}
        <audio ref={audioRef} src="/audio.mp3" preload="auto" />

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-white/50 tracking-wider">
          Powered by SANHER
        </div>
      </div>
    </div>
  );
}
