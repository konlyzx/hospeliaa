/** @type {import('next').NextConfig} */
const nextConfig = {
  // Experimental features para mejor rendimiento
  experimental: {
    // Optimización de bundles
    optimizePackageImports: [],
  },

  // Optimización de imágenes
  images: {
    // Bypass Next image optimizer host validation for external dynamic sources (e.g. Wasi)
    unoptimized: false,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hospelia.co',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'wp.hospelia.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'image.wasi.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.wasi.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.crc-2024.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'pplx-res.cloudinary.com',
        pathname: '/**',
      }
    ],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    dangerouslyAllowSVG: false,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },

  // Headers para optimización de cache y Content Security Policy
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=60, stale-while-revalidate=300'
          }
        ]
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },

    ]
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  // Compresión
  compress: true,

  // Configuración de redirects para SEO
  async redirects() {
    return [
      {
        source: '/propiedades-wasi',
        destination: '/propiedades',
        permanent: true,
      },
      {
        source: '/contacto',
        destination: '/ayuda',
        permanent: true,
      },
      {
        source: '/alojamientos',
        destination: '/',
        permanent: true,
      },
      {
        source: '/experiencias',
        destination: '/',
        permanent: true,
      },
      {
        source: '/recursos-anfitrion',
        destination: '/recursos-anfitriones',
        permanent: true,
      },
      // Broken Blog Links
      {
        source: '/blog/como-elegir-apartamento-cali',
        destination: '/blog/alojamientos-en-cali-guia-completa',
        permanent: true,
      },
      {
        source: '/blog/que-esperar-llegada-cali',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/reservas-seguras-cali',
        destination: '/blog',
        permanent: true,
      }
    ];
  },

};

export default nextConfig;
