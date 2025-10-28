import '../styles/globals.css';
export const metadata = {
  title: "What's Quacking",
  description: 'Demo de botón flotante + modal + feed'
};
export default function RootLayout({ children }){
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
