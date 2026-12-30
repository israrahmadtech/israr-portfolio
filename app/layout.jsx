import { Toaster } from "react-hot-toast";
import "./global.css";
import { portfolioProfile } from "./data/portfolio";
import SmoothScroll from "./components/scrolly/SmoothScroll";
import ThroughLine from "./components/scrolly/ThroughLine";

export const metadata = {
  title: portfolioProfile.name,
  description: portfolioProfile.footerDescription,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/israr7.png" />
      </head>
      <body>
        <Toaster position="top-right" />
        <ThroughLine />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
