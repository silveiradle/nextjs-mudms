/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // Esconde que o app usa Next.js (segurança básica)
  swcMinify: true, // Minifica o código JavaScript na build
  compress: true, // Ativa Gzip para dificultar inspeção
  
  async redirects() {
    return [
      { source: "/.env", destination: "/", permanent: false },
      { source: "/.git/config", destination: "/", permanent: false },
      { source: "/wp-config.php", destination: "/", permanent: false },
      { source: "/database.sql", destination: "/", permanent: false },
    ];
  },
  
  async headers() {
    return [
      {
        source: "/(.*)", // Aplica a todas as rotas
        headers: [
          { key: "X-Frame-Options", value: "DENY" }, // Evita ataques de Clickjacking
          { key: "X-Content-Type-Options", value: "nosniff" }, // Proteção extra
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
          { key: "X-XSS-Protection", value: "1; mode=block" }, // Proteção contra XSS
        ],
      },
    ];
  },
};

module.exports = nextConfig;
