import { Toaster } from "react-hot-toast";
import "./global.css";
import { portfolioProfile } from "./data/portfolio";

export const metadata = {
  title: `${portfolioProfile.name} - Frontend Developer (React & Next.js)`,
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
        {children}
      </body>
    </html>
  );
}
