import "./globals.css";
import Script from "next/script";

export const metadata = { title: "Ban Bann · Backend Engineer" };

const themeInit = `(function(){try{var m=localStorage.getItem('theme')||'system';var d=m==='system'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):m;var r=document.documentElement;r.dataset.theme=d;r.dataset.themeMode=m;}catch(e){}})();`;

const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "zpqi5fyg5g";
const clarityInit = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityId)});`;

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
      <body suppressHydrationWarning>
        {children}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {clarityInit}
        </Script>
      </body>
    </html>
  );
}
