import NavBar from "./components/NavBar";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col bg-white text-black font-sans">
        <NavBar />
        {children}
      </body>
    </html>
  );
}