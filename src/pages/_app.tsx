import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Fraunces, Outfit } from 'next/font/google';
import { ThemeProvider } from 'styled-components';
import { GlobalStyle } from '@/styles/globalStyles';
import { theme } from '@/styles/theme';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
});

const body = Outfit({
  subsets: ['latin'],
  variable: '--font-body',
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider theme={theme}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className={`${display.variable} ${body.variable}`}>
        <GlobalStyle />
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
  );
}
