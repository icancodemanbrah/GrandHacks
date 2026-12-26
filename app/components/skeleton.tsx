import "./skeleton.css";

// Bars standing in for words the organizers haven't settled yet. They're only for the eye: the text
// beside them always says what's missing, so nobody waits for something that isn't loading.
export function Skeleton({ lines = 2 }: { lines?: number }) {
  return (
    <span className="skel" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <i key={i} style={{ "--i": i } as React.CSSProperties} />
      ))}
    </span>
  );
}
