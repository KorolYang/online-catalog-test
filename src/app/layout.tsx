import { BottomNavigation } from "@/widgets/BottomNavigation/BottomNavigation";
import Header from "@/widgets/Header/Header";
import Footer from "@/widgets/Footer";
import { montserrat } from "@/shared/assets/fonts";

import "@/styles/reset.css";
import "@/styles/variables.css";
import "@/styles/globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={montserrat.variable}>
      <body>
        <Header />
        <main className="container">{children}</main>
        <BottomNavigation />
        <Footer />
      </body>
    </html>
  );
}
