/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The root URL redirects to the declared initial page. Keep the destination in sync
  // with ROUTES.home (`src/app/routes.ts`). This is why there is no `src/app/page.tsx`.
  async redirects() {
    return [{ source: "/", destination: "/modules/welcome/pages/welcome", permanent: false }];
  },
};

export default nextConfig;
