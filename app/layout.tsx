import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "LINTONS Beauty World",
  description: "Shop premium beauty, fragrance and skincare at Lintons Beauty World.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          id="simplexi-messenger"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function (w, d, s) {
                w.SimplexiMessenger = w.SimplexiMessenger || function () {
                  (w.SimplexiMessenger.q = w.SimplexiMessenger.q || []).push(arguments);
                };
                w.SimplexiMessenger('boot', {
                  host: 'https://api.simplexi.io',
                  messenger: '73a2e8b2-7740-40a1-85e4-dcbae99b29e8'
                });
                var js = d.createElement(s); js.async = 1;
                js.src = 'https://cdn.simplexi.io/simplexi-messenger.js';
                d.head.appendChild(js);
              })(window, document, 'script');
            `,
          }}
        />
      </body>
    </html>
  );
}
