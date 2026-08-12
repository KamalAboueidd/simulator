import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  title: "JS-Mastery Engine",
  description: "Interactive visualizer for JavaScript engine internals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={cn(
          "min-h-[100dvh] bg-background font-sans antialiased",
          GeistSans.variable,
          GeistMono.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PageTransition>
            <div className="flex h-[100dvh] flex-col overflow-hidden">
              <Navbar />
              <div className="flex-1 flex flex-col min-h-0 overflow-y-auto">
                {children}
              </div>
            </div>
          </PageTransition>
        </ThemeProvider>
      </body>
    </html>
  );
}
