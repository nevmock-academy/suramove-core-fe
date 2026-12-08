/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  
  allowedDevOrigins: ['192.168.1.13', 'localhost:3000'],

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async rewrites() {
    const apiUrl = process.env.API_URL ?? "http://139.190.103.103"
    
    return [
      { 
        source: "/api/v1/:path*", 
        destination: `${apiUrl}/api/v1/:path*` 
      }
    ]
  },
}

export default nextConfig