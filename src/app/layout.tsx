import Script from "next/script";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { LanguageProvider } from '@/contexts/LanguageContext';
import { CurrencyProvider } from '@/contexts/CurrencyContext';
import { RecommendationProvider } from '@/contexts/RecommendationContext';
import AppInitializer from "@/components/AppInitializer";
import DeferredWidgets from "./components/DeferredWidgets";
import BreadcrumbJsonLd from "./components/BreadcrumbJsonLd";
import Header from "./components/Header";
import { getOrganizationJsonLd, getWebSiteJsonLd, serializeJsonLd, siteMetadata } from "@/lib/seo";

const satoshi = localFont({
  src: './fonts/satoshi-variable.woff2',
  variable: '--font-satoshi',
  weight: '100 900',
  display: 'swap',
});

const geistMono = localFont({
  src: './fonts/geist-mono-latin.woff2',
  variable: '--font-geist-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: "#2563eb",
};

export const metadata: Metadata = {
  ...siteMetadata,
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/img/logo-hospelia.webp",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Hospelia",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${satoshi.variable} ${geistMono.variable}`} suppressHydrationWarning={true}>
      <head>


        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://wp.hospelia.co" />

        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/img/logo-hospelia.webp" />
        {/* Ahrefs site verification */}
        <meta
          name="ahrefs-site-verification"
          content="d38b90f794d34e4f448cd4a6a012383e96b4dade508d2f76817a058989e5d842"
        />

        {/* Google Tag (gtag.js) - Google Ads: AW-943201081 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-943201081"
          strategy="lazyOnload"
        />
        <Script id="google-ads-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-943201081');
          `}
        </Script>

        <script
          id="schema-org-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(getOrganizationJsonLd()) }}
        />
        <script
          id="schema-org-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(getWebSiteJsonLd()) }}
        />

        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          strategy="lazyOnload"
          data-key="1wcl4gD4wqhr8v184v7aEg"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning={true}>
        {/* Google Tag Manager */}
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?"&l="+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-ND6BWZ2P');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-ND6BWZ2P"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <LanguageProvider>
          <CurrencyProvider>
            <RecommendationProvider>
              <LocaleProvider>
                <AppInitializer />
                <Header />
                <div id="main-content" tabIndex={-1}>{children}</div>
                <DeferredWidgets />
              </LocaleProvider>
            </RecommendationProvider>
          </CurrencyProvider>
        </LanguageProvider>

        <BreadcrumbJsonLd />

        {/* Google Analytics optimizado con next/script */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=AW-943201081"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);} 
              gtag('js', new Date());
              gtag('config', 'AW-943201081', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        <Script
          id="gtag-conversion"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              function gtag_report_conversion(url) {
                var callback = function () {
                  if (typeof(url) != 'undefined') {
                    window.location = url;
                  }
                };
                gtag('event', 'conversion', {
                  'send_to': 'AW-943201081/8GhRCMusjZICELm24MED',
                  'event_callback': callback
                });
                return false;
              }
            `,
          }}
        />

        {/* Google tag (gtag.js) */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-24KSR9DCWR"
        />
        <Script
          id="gtag-analytics"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);} 
              gtag('js', new Date());
              gtag('config', 'G-24KSR9DCWR');
            `,
          }}
        />

        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2059684518101612');
              fbq('track', 'PageView');
            `,
          }}
        />

        {/* Meta Pixel Noscript */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2059684518101612&ev=PageView&noscript=1"
            alt="Facebook Pixel tracking pixel"
          />
        </noscript>
        {/* End Meta Pixel Code */}

        {/* Facebook Conversions API - Función para enviar eventos */}
        <Script
          id="facebook-conversions-api"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              // Función para enviar eventos de conversión a Facebook Conversions API
              window.sendFacebookConversion = async function(eventData) {
                try {
                  const response = await fetch('/api/facebook/conversions', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(eventData)
                  });
                  
                  if (!response.ok) {
                    throw new Error('Error al enviar evento a Facebook Conversions API');
                  }
                  
                  const result = await response.json();
                  console.log('Evento enviado exitosamente:', result);
                  return result;
                } catch (error) {
                  console.error('Error al enviar evento:', error);
                  throw error;
                }
              };

              // Función específica para eventos de compra
              window.trackPurchase = async function(purchaseData) {
                const eventData = {
                  data: [{
                    event_name: "Purchase",
                  }]
                };
                return window.sendFacebookConversion(eventData);
              };
            `,
          }}
        />
      </body>
    </html>
  );
}
