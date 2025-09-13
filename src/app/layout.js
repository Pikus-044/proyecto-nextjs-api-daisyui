

import "./globals.css";
import Navbar from "@/components/Navbar";


export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="halloween">
      <body
        
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
