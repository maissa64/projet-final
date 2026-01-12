import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
})
