'use client';

import { useState } from 'react';

export default function ChannelPage() {
  const [ready] = useState(false);
  return <main>{ready ? 'ready' : 'loading'}</main>;
}
