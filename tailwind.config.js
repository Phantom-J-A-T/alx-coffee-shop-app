module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        coffee: {
          primary: '#C67C4E', // The button color in your screenshots
          dark: '#0C0F14',    // Dark background
          gray: '#919191',    // Subtext
          dark: '#131313',     // For the top header section
          secondary: '#313131', // For the search bar background
          cream: '#F9F2ED',    // For the main bottom background
        },
      },
    },
  },
  plugins: [],
};