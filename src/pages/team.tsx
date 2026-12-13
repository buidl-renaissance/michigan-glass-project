import styled from 'styled-components';
import { Layout } from '@/components/Layout';
import { Kicker, Lead, PageTitle, Section, Wrap } from '@/components/ui';
import { team } from '@/content';

export default function TeamPage() {
  return (
    <Layout
      title="Our team"
      description="The artists, organizers, and volunteers who bring the Michigan Glass Project to life."
    >
      <Section>
        <Wrap>
          <Kicker>Our team</Kicker>
          <PageTitle>The people behind the Project.</PageTitle>
          <Lead>
            Meet the team behind the magic. We work year round to make it all happen. One thing we know for sure
            is that our vision is constantly evolving and with your support the possibilities are endless.
          </Lead>
          <Grid>
            {team.map((person) => (
              <Card key={person.email}>
                <img src={person.photo} alt="" />
                <h2>{person.name}</h2>
                <Role>{person.role}</Role>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </Card>
            ))}
          </Grid>
          <Note>Shout out to our on site staff, of whom there are many. It takes a village to Project.</Note>
        </Wrap>
      </Section>
    </Layout>
  );
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 32px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 14px;
    background: ${({ theme }) => theme.surface};
  }

  h2 {
    margin: 10px 0 0;
    font-size: 1.05rem;
  }

  a {
    color: ${({ theme }) => theme.teal};
    font-size: 0.86rem;
    word-break: break-word;
  }
`;

const Role = styled.p`
  margin: 4px 0 6px;
  color: ${({ theme }) => theme.muted};
  font-size: 0.92rem;
`;

const Note = styled.p`
  margin-top: 28px;
  color: ${({ theme }) => theme.muted};
`;
