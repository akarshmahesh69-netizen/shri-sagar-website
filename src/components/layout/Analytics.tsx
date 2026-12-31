import Script from "next/script";

/** Google Analytics 4 property "shrisagarxpress.com" (account hello.shrisagarxpress@gmail.com). */
export const GA_ID = "G-Z8D6FJ3E9D";

// Loaded only after the page has finished loading ("lazyOnload"), so it never competes with the
// top photo. Page changes inside the site are counted by GA's enhanced measurement (history events).
export function Analytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
