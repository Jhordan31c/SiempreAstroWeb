export default function HighlightSiempre({text}: { text: string }) {
    return text.split(/(SIEMPRE|Siempre)/g).map((part: string, i: number) =>
    /^(SIEMPRE|Siempre)$/.test(part)
      ? <span key={i} className="text-current drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">{part}</span>
      : part
  );
}