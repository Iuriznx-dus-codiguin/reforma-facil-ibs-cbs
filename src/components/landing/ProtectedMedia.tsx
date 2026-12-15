// Amostras do kit com proteção contra download.
// Os arquivos em /public/kit já saem com resolução reduzida, desfoque leve e marca d'água gravada.
// Aqui a tela soma mais barreiras: imagem como fundo CSS (sem "Salvar imagem como"), vídeo sem
// controles nem menu, camada transparente por cima, clique direito, arrastar e seleção bloqueados.
import { useEffect, useRef, type CSSProperties } from "react";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export type Media =
  { kind: "video"; src: string; poster: string } | { kind: "image"; src: string; ratio: number };

const block = (e: { preventDefault: () => void }) => e.preventDefault();

const noCallout: CSSProperties = { WebkitTouchCallout: "none", WebkitUserSelect: "none" };

/**
 * Vídeo que começa a baixar pouco antes de aparecer e toca sozinho (sem som) quando entra na tela.
 * Sem som é a condição dos navegadores para tocar sem clique. Se o navegador ainda assim
 * bloquear (ex.: modo economia de bateria do iPhone), tenta de novo no primeiro toque na página.
 */
function ProtectedVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    const load = () => {
      if (!v.getAttribute("src")) {
        v.preload = "auto";
        v.src = src;
        v.load();
      }
    };
    if (!("IntersectionObserver" in window)) {
      load();
      void v.play().catch(() => {});
      return;
    }
    let onScreen = false;
    const retry = () => {
      if (onScreen) void v.play().catch(() => {});
    };
    const play = () => {
      load();
      void v.play().catch(() => {
        document.addEventListener("touchstart", retry, { once: true, passive: true });
        document.addEventListener("click", retry, { once: true });
      });
    };
    const near = new IntersectionObserver(([e]) => e?.isIntersecting && load(), {
      rootMargin: "600px 600px",
    });
    const seen = new IntersectionObserver(
      ([e]) => {
        onScreen = !!e?.isIntersecting;
        if (onScreen) play();
        else v.pause();
      },
      { threshold: 0.4 },
    );
    near.observe(v);
    seen.observe(v);
    return () => {
      near.disconnect();
      seen.disconnect();
      document.removeEventListener("touchstart", retry);
      document.removeEventListener("click", retry);
    };
  }, [src]);
  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
      tabIndex={-1}
      aria-hidden
      className="absolute inset-0 size-full object-cover object-top"
    />
  );
}

export function ProtectedMedia({
  media,
  label,
  className,
}: {
  media: Media;
  /** Descrição para leitores de tela. */
  label: string;
  className?: string;
}) {
  const ratio = media.kind === "image" ? media.ratio : 16 / 9;
  return (
    <figure
      role="img"
      aria-label={label}
      onContextMenu={block}
      onDragStart={block}
      onCopy={block}
      style={noCallout}
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/10 bg-navy-deep shadow-soft select-none",
        className,
      )}
    >
      {/* barra de janela, para a amostra parecer um print de tela */}
      <div
        className="flex items-center gap-1.5 border-b border-white/10 bg-navy px-3 py-2"
        aria-hidden
      >
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-amber-300/80" />
        <span className="size-2.5 rounded-full bg-green/80" />
      </div>
      <div className="relative w-full" style={{ aspectRatio: String(ratio) }}>
        {media.kind === "video" && <ProtectedVideo src={media.src} poster={media.poster} />}
        {media.kind === "image" && (
          <div
            aria-hidden
            className="absolute inset-0 bg-cover bg-top bg-no-repeat"
            style={{ backgroundImage: `url(${media.src})` }}
          />
        )}
        {/* desfoque leve extra e camada que recebe todos os cliques */}
        <div
          aria-hidden
          className="absolute inset-0 backdrop-blur-[0.4px]"
          onContextMenu={block}
          onMouseDown={block}
          onDragStart={block}
        />
        <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-navy-deep/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white/85">
          <ShieldCheck className="size-3 text-highlight" aria-hidden />
          Amostra
        </span>
      </div>
    </figure>
  );
}
