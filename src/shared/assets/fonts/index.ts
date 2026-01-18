import localFont from "next/font/local";

export const montserrat = localFont({
    src: [
      {
        path: './Montserrat/MontserratRegular.woff2',
        weight: '500',
        style: 'normal',
      },
      {
        path: './Montserrat/MontserratMedium.woff2',
        weight: '500',
        style: 'normal',
      },
      {
        path: './Montserrat/Montserrat-Bold.woff2',
        weight: '800',
        style: 'normal',
      },
    ],
    variable: '--font-montserrat',
    display: 'swap',
  });