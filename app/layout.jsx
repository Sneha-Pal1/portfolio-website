import "../src/index.css";

export const metadata = {
  title: "Udai Das",
  description: "Portfolio website of Udai Das",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-primary text-white font-[family-name:var(--font-funnel-display)]">
        {children}
      </body>
    </html>
  );
}
