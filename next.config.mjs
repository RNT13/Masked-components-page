/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.0.106'],

  async redirects() {
    return [
      {
        source: '/docs/sidebar',
        destination: '/docs/components/masked-sidebar',
        permanent: true
      },
      {
        source: '/docs/input',
        destination: '/docs/components/masked-input',
        permanent: true
      },
      {
        source: '/docs/form',
        destination: '/docs/components/masked-form',
        permanent: true
      },
      {
        source: '/docs/table',
        destination: '/docs/components/masked-table',
        permanent: true
      },
      {
        source: '/docs/dashboard',
        destination: '/docs/components/masked-dashboard',
        permanent: true
      },
      {
        source: '/docs/command-palette',
        destination: '/docs/components/masked-command-palette',
        permanent: true
      }
    ]
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**'
      }
    ]
  },

  compiler: {
    styledComponents: true
  }
}

export default nextConfig
