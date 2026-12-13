import { useState, type ReactNode } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import styled from 'styled-components';
import { BlockMembers } from '@/components/BlockMembers';
import { address, nav, nonprofit, SITE_URL } from '@/content';
import { Wrap } from '@/components/ui';

export function Layout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const fullTitle = title.includes('Michigan Glass') ? title : `${title} · The Michigan Glass Project`;

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${SITE_URL}/images/og.jpg`} />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.png" />
      </Head>
      <Header>
        <Wrap>
          <Bar>
            <Brand href="/" aria-label="The Michigan Glass Project, home">
              <img src="/logo.png" alt="" width={64} height={64} />
            </Brand>
            <Nav aria-label="Primary">
              {nav.map((item) => (
                <NavLink key={item.href} href={item.href}>
                  {item.label}
                </NavLink>
              ))}
            </Nav>
            <MenuButton type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
              {open ? 'Close' : 'Menu'}
            </MenuButton>
          </Bar>
          {open ? (
            <MobileNav aria-label="Primary">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </MobileNav>
          ) : null}
        </Wrap>
      </Header>
      <main>{children}</main>
      <Footer>
        <Wrap>
          <FooterGrid>
            <div>
              <FooterName>The Michigan Glass Project</FooterName>
              <FooterLine>{address.place}</FooterLine>
              <FooterLine>
                {address.street}, {address.city}
              </FooterLine>
              <FooterLine>
                <a href="mailto:info@themichiganglassproject.com">info@themichiganglassproject.com</a>
              </FooterLine>
            </div>
            <Social>
              <a href="https://www.instagram.com/themichiganglassproject">Instagram</a>
              <a href="https://www.facebook.com/themichiganglassproject">Facebook</a>
              <a href="https://www.themichiganglassproject.com/donate">Donate</a>
            </Social>
          </FooterGrid>
          <Legal>© 2026 The Michigan Glass Project. {nonprofit}</Legal>
          <BlockMembers />
        </Wrap>
      </Footer>
    </>
  );
}

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  background: #000;
  border-bottom: 1px solid ${({ theme }) => theme.line};
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 84px;
`;

const Brand = styled(Link)`
  display: block;
  flex: 0 0 auto;
  line-height: 0;

  img {
    display: block;
    width: 64px;
    height: 64px;
    object-fit: cover;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin-left: auto;

  @media (max-width: 760px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 650;
  letter-spacing: 0.02em;

  &:hover {
    color: ${({ theme }) => theme.teal};
  }
`;

const MenuButton = styled.button`
  display: none;
  margin-left: auto;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.line};
  border-radius: 999px;
  min-height: 40px;
  padding: 0 14px;

  @media (max-width: 760px) {
    display: inline-flex;
    align-items: center;
  }
`;

const MobileNav = styled.nav`
  display: grid;
  gap: 12px;
  padding: 0 0 18px;

  a {
    text-decoration: none;
    font-weight: 650;
  }
`;

const Footer = styled.footer`
  padding: 48px 0 64px;
  background: #070908;
  border-top: 1px solid ${({ theme }) => theme.line};
`;

const FooterGrid = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
`;

const FooterName = styled.p`
  margin: 0 0 8px;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.4rem;
`;

const FooterLine = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.muted};

  a {
    color: ${({ theme }) => theme.teal};
  }
`;

const Social = styled.div`
  display: flex;
  gap: 16px;
  align-items: flex-start;

  a {
    color: ${({ theme }) => theme.teal};
    font-weight: 700;
    text-decoration: none;
  }
`;

const Legal = styled.p`
  margin: 22px 0 0;
  max-width: 52rem;
  color: ${({ theme }) => theme.muted};
  font-size: 0.86rem;
`;
