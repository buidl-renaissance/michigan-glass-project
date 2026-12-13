import Link from 'next/link';
import styled from 'styled-components';
import { Layout } from '@/components/Layout';
import { Button, ButtonRow, Ghost, Kicker, PageTitle, Photo, Prose, Section, TextLink, Wrap } from '@/components/ui';
import { about, documentary, press } from '@/content';

export default function AboutPage() {
  return (
    <Layout
      title="About"
      description="Founded in 2012, The Michigan Glass Project is a community of artists creating art that gives back."
    >
      <Section>
        <Wrap>
          <Kicker>About us</Kicker>
          <PageTitle>Creating art that gives back.</PageTitle>
          <Columns>
            <Prose>
              <p>{about.founded}</p>
              <p>{about.body}</p>
              <p>{about.close}</p>
              <Quote>
                “{about.quote}”
                <cite>— {about.quoteBy}</cite>
              </Quote>
            </Prose>
            <Frame>
              <Photo src="/images/banner.jpg" alt="A hanging Michigan Glass Project banner" />
            </Frame>
          </Columns>
        </Wrap>
      </Section>

      <Band>
        <Wrap>
          <Kicker>Our mission</Kicker>
          <h2>A place for artists to give back</h2>
          <Prose>
            <p>{about.mission}</p>
            <p>{about.purpose}</p>
            <p>{about.team}</p>
            <p>{about.since}</p>
          </Prose>
          <ButtonRow>
            <Button href="/beneficiaries">Beneficiaries</Button>
            <Ghost href="/team">The team</Ghost>
          </ButtonRow>
        </Wrap>
      </Band>

      <Section>
        <Wrap>
          <Split>
            <Frame>
              <Photo src="/images/documentary.jpg" alt="Still from the Michigan Glass Project documentary" />
            </Frame>
            <div>
              <Kicker>Documentary</Kicker>
              <h2>{documentary.title}</h2>
              <p>{documentary.runtime}. Directed by {documentary.director}.</p>
              <p>{documentary.premiere}</p>
              <p>{documentary.festival}</p>
              <p>{documentary.synopsis}</p>
              <p>
                <TextLink href="https://www.themichiganglassproject.com/documentary">
                  Documentary page
                </TextLink>
              </p>
            </div>
          </Split>
        </Wrap>
      </Section>

      <Section style={{ paddingTop: 0 }}>
        <Wrap>
          <Kicker>Press</Kicker>
          <h2>Coverage</h2>
          <Press>
            {press.map((item) => (
              <a key={item.href} href={item.href}>
                <strong>{item.outlet}</strong>
                {item.year ? <span>{item.year}</span> : null}
              </a>
            ))}
          </Press>
          <p>
            <Link href="/beneficiaries">Past beneficiaries</Link> include Art Road and the Belle Isle Aquarium.
          </p>
        </Wrap>
      </Section>
    </Layout>
  );
}

const Columns = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 36px;
  margin-top: 28px;
  align-items: start;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Frame = styled.div`
  overflow: hidden;
  border-radius: 18px;
  aspect-ratio: 4 / 5;
  background: ${({ theme }) => theme.surface};
`;

const Quote = styled.blockquote`
  margin: 8px 0 0;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.7rem;
  line-height: 1.25;
  letter-spacing: -0.02em;

  cite {
    display: block;
    margin-top: 10px;
    font-family: ${({ theme }) => theme.fontBody};
    font-size: 0.85rem;
    font-style: normal;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.teal};
  }
`;

const Band = styled.section`
  padding: 64px 0;
  background: ${({ theme }) => theme.surface};

  h2 {
    margin: 10px 0 18px;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 560;
    letter-spacing: -0.03em;
  }
`;

const Split = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 36px;
  align-items: center;

  h2 {
    margin: 8px 0 12px;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 560;
  }

  p {
    color: ${({ theme }) => theme.muted};
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Press = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin: 18px 0 22px;

  a {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 14px 16px;
    border: 1px solid ${({ theme }) => theme.line};
    border-radius: 12px;
    text-decoration: none;
  }

  span {
    color: ${({ theme }) => theme.teal};
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;
