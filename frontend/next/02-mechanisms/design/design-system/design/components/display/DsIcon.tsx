/** DsIcon — icon slot. A consumer may override the glyph; the class keeps it token-sized. */
export function DsIcon({ name, label }: { name: string; label?: string }) {
  return (
    <span className="ds-icon" role="img" aria-label={label ?? name} data-icon={name}>
      {name}
    </span>
  );
}
