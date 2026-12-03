import "./globals.css";

export const metadata = { title: "Ban Bann · Backend Engineer" };

const themeInit = `(function(){try{var m=localStorage.getItem('theme')||'system';var d=m==='system'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):m;var r=document.documentElement;r.dataset.theme=d;r.dataset.themeMode=m;}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
