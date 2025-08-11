/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		screens: {
			sm: "375px",
			md: "768px",
			lg: "1200px",
		  },
		  fontFamily: {
			heading: "Inter, sans-serif",
			body: "Karla, sans-serif",
		  },
		  container: {
			center: true,
			padding: {
			  sm: "1.5rem",
			  md: "2rem",
			  lg: "5.5rem",
			},
		  },
		extend: {
			keyframes: {
				shimmer: {
					'0%': { 'background-position': '-200% 0' },
					'100%': { 'background-position': '200% 0' },
				},
			},
			animation: {
				shimmer: 'shimmer 2s ease-out forwards',
			}
		},
	},
	plugins: [require("@tailwindcss/typography")],
}
