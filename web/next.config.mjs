if (process.env.VERCEL && !process.env.API_ORIGIN) {
  throw new Error('API_ORIGIN is not set. Add it under Environment Variables in the Vercel project settings, then redeploy.');
}

const API_ORIGIN = process.env.API_ORIGIN ?? 'http://localhost:4000';

/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${API_ORIGIN}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
