import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: '/resume',
        destination: 'https://yashpatel-it.github.io/RESUME/resume.pdf',
        permanent: true, 
      },
    ]
  },
};

export default nextConfig;
