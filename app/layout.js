import "swiper/css";
import "swiper/css/navigation";
import "../public/assets/css/style.css";
import "react-modal-video/css/modal-video.css";
import RootLayoutClient from "./root-layout-client";

export const metadata = {
  title: "NGO Website Development Company | NGO CRM & Digital Marketing Services India",
  description: "We provide NGO website development, donor management systems, CRM software, and digital marketing services to help NGOs increase donations and scale impact.",
};

export default function RootLayout({ children }) {
  return (
    <html data-scroll-behavior="smooth">
      <head>
        <link
          href="https://fonts.bunny.net/css?family=chivo:700|manrope:400,500,700,800|shippori-mincho:700,800"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <RootLayoutClient>
          {children}
        </RootLayoutClient>
      </body>
    </html>
  );
}
