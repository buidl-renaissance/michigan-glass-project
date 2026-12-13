import Link from 'next/link';
import styled from 'styled-components';
import { Layout } from '@/components/Layout';
import { Button, ButtonRow, Ghost, Kicker, Lead, Photo, Section, Wrap } from '@/components/ui';
import { about, address, festival2024, products, shopBlurb } from '@/content';

const highlights = [
  { href: '/experience', title: 'Glass', text: 'Flameworking, cold working, and neon, with artists from across the country.', image: '/images/festival/glass.jpg', alt: 'Glass artists flameworking at the Michigan Glass Project' },
  { href: '/experience', title: 'Art', text: 'Painters, graffiti writers, and mixed media artists working live in the courtyard and the Art House.', image: '/images/festival/art.jpg', alt: 'Painters working on canvases at the Michigan Glass Project' },
  { href: '/experience', title: 'Music', text: 'A main stage over the Russell courtyard, plus DJs and acoustic sets closer to the flameworkers.', image: '/images/festival/music.jpg', alt: 'Musicians on the outdoor stage at the Michigan Glass Project' },
];

export default function HomePage() {
  return (
    <Layout
      title="The Michigan Glass Project | Detroit"
      description="The Michigan Glass Project is a Detroit community of artists, founded in 2012, creating art that gives back."
    >
      <Hero>
        <Photo src="/images/festival/glass.jpg" alt="Glass artists flameworking at the Michigan Glass Project" />
        <Shade />
        <HeroCopy>
          <Wrap>
            <Kicker>Detroit · Founded 2012</Kicker>
            <HeroTitle>The Michigan Glass Project</HeroTitle>
            <Lead>{about.founded}</Lead>
            <ButtonRow>
              <Button href="/experience">The festival</Button>
              <Ghost href="/about">About</Ghost>
            </ButtonRow>
          </Wrap>
        </HeroCopy>
      </Hero>

      <Section>
        <Wrap>
          <Split>
            <div>
              <Kicker>About us</Kicker>
              <h2>Art that gives back</h2>
              <Lead>{about.body}</Lead>
              <Lead>{about.close}</Lead>
              <ButtonRow>
                <Button href="/about">Our mission</Button>
                <Ghost href="https://www.themichiganglassproject.com/donate">Donate</Ghost>
              </ButtonRow>
            </div>
            <Frame>
              <Photo src="/images/torch-flame.jpg" alt="A torch flame at the Michigan Glass Project" />
            </Frame>
          </Split>
        </Wrap>
      </Section>

      <Band>
        <Wrap>
          <Kicker>The festival</Kicker>
          <h2>Glass, art, and music at the Russell</h2>
          <Cards>
            {highlights.map((item) => (
              <Card key={item.title} href={item.href}>
                <CardPhoto src={item.image} alt={item.alt} />
                <CardBody>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </CardBody>
              </Card>
            ))}
          </Cards>
          <Note>
            {festival2024.title}: {festival2024.when} at {address.place}. Registration for that festival is closed.
          </Note>
        </Wrap>
      </Band>

      <Section>
        <Wrap>
          <HeadRow>
            <div>
              <Kicker>The MGP shop</Kicker>
              <h2>Bestsellers</h2>
              <Lead>{shopBlurb}</Lead>
            </div>
            <Ghost href="/shop">All listed pieces</Ghost>
          </HeadRow>
          <ShopGrid>
            {products.slice(0, 4).map((product) => (
              <ShopItem key={product.name} href={product.href}>
                <strong>{product.name}</strong>
                <span>{product.price}</span>
              </ShopItem>
            ))}
          </ShopGrid>
        </Wrap>
      </Section>

      <Visit>
        <Wrap>
          <Kicker>Visit</Kicker>
          <h2>{address.place}</h2>
          <Lead>
            {address.street}
            <br />
            {address.city}
          </Lead>
          <ButtonRow>
            <Button href="/classes">Classes</Button>
            <Ghost href="/contact">Contact</Ghost>
            <Ghost href="/team">The team</Ghost>
          </ButtonRow>
        </Wrap>
      </Visit>
    </Layout>
  );
}

const Hero = styled.section`
  position: relative;
  min-height: 78vh;
  background: #000;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
`;

const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.82));
`;

const HeroCopy = styled.div`
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 78vh;
  padding: 80px 0 56px;
`;

const HeroTitle = styled.h1`
  margin: 12px 0 0;
  max-width: 12ch;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-weight: 560;
  font-size: clamp(3.2rem, 8vw, 6.4rem);
  line-height: 0.9;
  letter-spacing: -0.04em;
`;

const Split = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  align-items: center;

  h2 {
    margin: 10px 0 0;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 560;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Frame = styled.div`
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 18px;
  background: ${({ theme }) => theme.surface};
`;

const Band = styled.section`
  padding: 72px 0;
  background: ${({ theme }) => theme.surface};

  h2 {
    margin: 10px 0 22px;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 560;
    letter-spacing: -0.03em;
  }
`;

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled(Link)`
  display: block;
  overflow: hidden;
  border-radius: 16px;
  background: #000;
  text-decoration: none;
  color: inherit;

  &:hover h3 {
    color: ${({ theme }) => theme.teal};
  }
`;

const CardPhoto = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
`;

const CardBody = styled.div`
  padding: 16px 16px 18px;

  h3 {
    margin: 0;
    font-size: 1.25rem;
  }

  p {
    margin: 8px 0 0;
    color: ${({ theme }) => theme.muted};
  }
`;

const Note = styled.p`
  margin: 18px 0 0;
  color: ${({ theme }) => theme.muted};
`;

const HeadRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-end;
  flex-wrap: wrap;

  h2 {
    margin: 10px 0 0;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 560;
    letter-spacing: -0.03em;
    line-height: 1;
  }
`;

const ShopGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 28px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ShopItem = styled.a`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 140px;
  padding: 16px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.line};
  text-decoration: none;
  color: inherit;

  span {
    color: ${({ theme }) => theme.teal};
    font-weight: 700;
  }

  &:hover {
    border-color: ${({ theme }) => theme.teal};
  }
`;

const Visit = styled.section`
  padding: 0 0 80px;

  h2 {
    margin: 10px 0 0;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 560;
    letter-spacing: -0.03em;
  }
`;
