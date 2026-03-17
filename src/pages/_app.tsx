import { useState } from "react";
import type { AppProps } from "next/app";
import { Inter, Space_Grotesk } from "next/font/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GameProvider } from "@/data-management/context/GameContext";
import "@/styles/globals.css";
import { cn } from "@/utils/tw";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <GameProvider>
        <div
          className={cn(
            `${inter.variable} ${spaceGrotesk.variable}`,
            "min-h-screen",
          )}
        >
          <Component {...pageProps} />
        </div>
      </GameProvider>
    </QueryClientProvider>
  );
}
