/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // enable manual dark mode via a .dark class on <html>
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,css}',
  ],
  theme: {
    extend: {},
  },
  // Safelist common class patterns used in the app so Tailwind includes them
  safelist: [
    'min-h-screen',
    'flex',
    'items-center',
    'justify-center',
    'p-6',
    'max-w-xl',
    'w-full',
    'rounded-xl',
    'shadow-lg',
    'gap-4',
    'mb-4',
    'h-8',
    'w-8',
    'text-2xl',
    'font-semibold',
    'px-4',
    'py-2',
    'rounded',
    'border',
    'px-3',
    'text-sm',
    'mt-6',
    'text-xs',
    // patterns
    { pattern: /^bg(?:-(?:white|gray|blue)\b.*)?/ },
    { pattern: /^text-(?:gray|white)\b/ },
    { pattern: /^dark:/ },
    { pattern: /^hover:/ },
  ],
  plugins: [],
}
