import "../assets/tailwind.css";

export default function Layout({ children }) {
  return (
    <>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <title>Astro Basics</title>
        </head>
        <body>
          {children}
        </body>
      </html>
    </>
  );
}
