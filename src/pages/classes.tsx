import styled from 'styled-components';
import { Layout } from '@/components/Layout';
import { Button, Kicker, Lead, PageTitle, Section, Wrap } from '@/components/ui';
import { classes, longerClasses } from '@/content';

const CLASS_PAGE = 'https://www.themichiganglassproject.com/our-classes';

export default function ClassesPage() {
  return (
    <Layout
      title="Classes"
      description="Glass experiences, workshops, and lampworking courses published by The Michigan Glass Project."
    >
      <Section>
        <Wrap>
          <Split>
            <div>
              <Kicker>Our classes</Kicker>
              <PageTitle>Learn the torch, the kiln, and the hot shop.</PageTitle>
              <Lead>
                These are the classes and prices listed on the Michigan Glass Project class page. Dates and
                reservations are there too.
              </Lead>
              <Button href={CLASS_PAGE}>See dates and reserve</Button>
            </div>
            <img src="/images/hot-shop.jpg" alt="Hot shop glasswork at Michigan Hot Glass on Clay Street" />
          </Split>
          <Grid>
            {classes.map((item) => (
              <Card key={item.name}>
                <Kicker>{item.price}</Kicker>
                <h2>{item.name}</h2>
                <p>{item.text}</p>
              </Card>
            ))}
          </Grid>
          <Grid>
            {longerClasses.map((item) => (
              <Card key={item.name}>
                <Kicker>{item.price}</Kicker>
                <h2>{item.name}</h2>
                <p>{item.text}</p>
              </Card>
            ))}
          </Grid>
        </Wrap>
      </Section>
    </Layout>
  );
}

const Split = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  align-items: center;

  img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    border-radius: 16px;
  }

  a {
    margin-top: 22px;
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 28px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  padding: 18px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.line};

  h2 {
    margin: 8px 0;
    font-size: 1.35rem;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-weight: 560;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.muted};
  }
`;
