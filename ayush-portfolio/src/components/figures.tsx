/** Mona Sans pulls "7.7" so tight that the point disappears at small sizes. This sets numbers with a decimal point without kerning. */
export function Figures({ children }: { children: string }) {
  return children.split(/(\d+\.\d+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="[font-kerning:none]">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
