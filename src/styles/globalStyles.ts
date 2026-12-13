import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html, body, #__next { min-height: 100%; }
  html { background: ${({ theme }) => theme.bg}; }
  body {
    margin: 0;
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    font-family: ${({ theme }) => theme.fontBody};
    font-size: 17px;
    line-height: 1.55;
  }
  a { color: inherit; }
  img { max-width: 100%; }
  button, input, textarea { font: inherit; color: inherit; }
  ::selection { background: ${({ theme }) => theme.teal}; color: #04211f; }
`;
