import type { NextConfig } from "next";

// 'unsafe-eval' solo es necesario en desarrollo (React usa eval para debug).
// En producción se elimina para no permitir ejecución dinámica.
const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'" + (isDev ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  "connect-src 'self' https:",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: csp,
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },

  async redirects() {
    return [
      // Redirige agendio.cl/reservar/[slug] → app.agendio.cl/reservar/[slug]
      {
        source: "/reservar/:slug",
        destination: "https://app.agendio.cl/reservar/:slug",
        permanent: true, // HTTP 308 — redireccion permanente SEO-friendly
      },
      // Redirige agendio.cl/reservar (sin slug) al planner
      {
        source: "/reservar",
        destination: "https://app.agendio.cl/reservar",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;


