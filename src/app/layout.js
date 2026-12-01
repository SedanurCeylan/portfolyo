import "./globals.css";
import "./creatie.css";
import "./responsive.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { SitePreferencesProvider } from "@/context/SitePreferences";
import { SiteContentProvider } from "@/context/SiteContent";

export const dynamic = "force-dynamic";
export { getSiteMetadata as generateMetadata } from "@/lib/siteMetadata";

export default function RootLayout({ children }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html:`try{const t=localStorage.getItem('portfolio-theme')||((matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light');document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}`}} />
      </head>
      <body suppressHydrationWarning>
        <SitePreferencesProvider>
          <SiteContentProvider>
            <Navbar />
            {children}
            <Footer />
          </SiteContentProvider>
        </SitePreferencesProvider>
      </body>
    </html>
  );
}
