import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	devIndicators: false,
	images: {
		formats: ["image/webp"],
		deviceSizes: [384, 480, 640, 750, 828, 960, 1080, 1280, 1536, 1920],
		imageSizes: [48, 80, 128, 192, 256, 320],
		qualities: [75, 85],
		remotePatterns: [],
	},
};

export default nextConfig;
