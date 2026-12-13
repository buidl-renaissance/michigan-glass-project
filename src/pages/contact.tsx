import styled from 'styled-components';
import { Layout } from '@/components/Layout';
import { Kicker, Lead, PageTitle, Section, TextLink, Wrap } from '@/components/ui';
import { address } from '@/content';

export default function ContactPage() {
  return (
    <Layout
      title="Contact"
      description="Contact The Michigan Glass Project at the Russell Industrial Center in Detroit."
    >
      <Section>
        <Wrap>
          <Kicker>Contact</Kicker>
          <PageTitle>Want more Project?</PageTitle>
          <Lead>
            Sign up for MGP news on their site, or write the team. Art donations can be shipped to the Russell
            address below, attention The Michigan Glass Project.
          </Lead>
          <Grid>
            <Card>
              <h2>Studio</h2>
              <p>
                {address.place}
                <br />
                {address.street}
                <br />
                {address.city}
              </p>
            </Card>
            <Card>
              <h2>Email</h2>
              <p>
                <TextLink href="mailto:info@themichiganglassproject.com">info@themichiganglassproject.com</TextLink>
                <br />
                Allison Key, Executive Director
              </p>
            </Card>
            <Card>
              <h2>Social</h2>
              <p>
                <TextLink href="https://www.instagram.com/themichiganglassproject">Instagram</TextLink>
                <br />
                <TextLink href="https://www.facebook.com/themichiganglassproject">Facebook</TextLink>
              </p>
            </Card>
            <Card>
              <h2>Give</h2>
              <p>
                <TextLink href="https://www.themichiganglassproject.com/donate">Donate</TextLink>
                <br />
                <TextLink href="https://www.themichiganglassproject.com/contact">Message form</TextLink>
              </p>
            </Card>
          </Grid>
        </Wrap>
      </Section>
    </Layout>
  );
}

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
    margin: 0 0 8px;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-weight: 560;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.muted};
  }
`;
