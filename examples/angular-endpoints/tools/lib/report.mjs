/** Minimal Reporter mirroring the A2 tool contract: PASS/FAIL/WARN/INFO lines. */
export function reporter(tool, subject) {
  const counts = { failed: 0, warns: 0 };
  const line = (verdict, domain, message, file) => {
    process.stdout.write(`${verdict}: [${tool}/${domain}] (${subject}) ${message}${file ? ` @ ${file}` : ''}\n`);
  };
  return {
    pass: (domain, message, file) => line('PASS', domain, message, file),
    fail: (domain, message, file) => { counts.failed += 1; line('FAIL', domain, message, file); },
    warn: (domain, message, file) => { counts.warns += 1; line('WARN', domain, message, file); },
    info: (domain, message, file) => line('INFO', domain, message, file),
    counts,
  };
}

/** Read a `--name=value` argument from process.argv. */
export function arg(name) {
  const prefix = `--${name}=`;
  const hit = process.argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : undefined;
}
