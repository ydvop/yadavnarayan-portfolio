/** @type {import('next').NextConfig} */
const nextConfig = {
  // The films moved onto the page with all the work.
  redirects: async () => [{ source: "/films", destination: "/work?show=video", permanent: true }],
  images: { qualities: [75, 85] },
  experimental: {
    // Lets a project image expand into its case page on navigation.
    viewTransition: true,
  },
};

export default nextConfig;
