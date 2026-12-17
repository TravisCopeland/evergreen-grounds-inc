/** @type {import('next').NextConfig} */
const nextConfig = {
	async redirects() {
		return [
			{
				source: "/quote",
				destination: "/contact-us",
				permanent: true,
			},
		];
	},
};

export default nextConfig;
