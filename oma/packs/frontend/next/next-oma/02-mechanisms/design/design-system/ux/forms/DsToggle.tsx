"use client";

import { DsSwitch } from "../../design/components";

export function DsToggle({ checked, label, onChange }: { checked: boolean; label?: string; onChange?: (checked: boolean) => void }) {
  return <DsSwitch checked={checked} label={label} onChange={onChange} />;
}
