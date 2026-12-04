import Script from "next/script";
import body from "./body.html.js";

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: body }} suppressHydrationWarning />
      <Script src="/site.js?v=42" strategy="afterInteractive" />
    </>
  );
}
