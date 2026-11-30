import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
//definimos el puerto para q solo agarre el 5173
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true }
});