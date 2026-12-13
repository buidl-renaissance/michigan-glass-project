import styled from 'styled-components';
import { Layout } from '@/components/Layout';
import { Kicker, Lead, PageTitle, Prose, Section, TextLink, Wrap } from '@/components/ui';
import { artRoadYears } from '@/content';

export default function BeneficiariesPage() {
  return (
    <Layout
      title="Beneficiaries"
      description="Art Road and the Belle Isle Aquarium, the nonprofits supported by the Michigan Glass Project."
    >
      <Section>
        <Wrap>
          <Kicker>2015–2025 beneficiary</Kicker>
          <PageTitle>Art Road</PageTitle>
          <Lead>
            In 2015, the Project began a partnership with Art Road, a Detroit nonprofit reintroducing art classes
            into Detroit Public School curriculums.
          </Lead>
          <Check>
            <img
              src="/images/art-road-check.jpg"
              alt="Michigan Glass Project presenting a check for $50,000 to Art Road Nonprofit, dated December 12, 2024"
            />
            <figcaption>
              A check dated December 12, 2024, payable to Art Road Nonprofit for $50,000. Memo: 2024 donation.
            </figcaption>
          </Check>
          <Prose>
            <p>
              The Project’s beneficiaries page says 51 out of 83 Detroit Public Schools, or approximately 24,000
              students, are without art class. Art Road was started by Carol Hofgartner to provide art classes,
              supplies, and instructors to elementary schools in Detroit. At the time of that page, Art Road had
              reached 4 schools.
            </p>
          </Prose>
          <Years>
            {artRoadYears.map((item) => (
              <li key={item.year}>
                <strong>{item.year}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </Years>
          <p>
            <TextLink href="https://www.artroadnonprofit.org">artroadnonprofit.org</TextLink>
            {' · '}
            <TextLink href="https://www.instagram.com/artroad_detroit">@artroad_detroit</TextLink>
          </p>
        </Wrap>
      </Section>
      <Band>
        <Wrap>
          <Kicker>2012–2014 beneficiary</Kicker>
          <h2>Belle Isle Aquarium</h2>
          <Prose>
            <p>
              Belle Isle Park is a 982-acre island on the Detroit River. The Belle Isle Aquarium, in a Beaux-Arts
              building designed by Albert Kahn, operated from August 18, 1904 to April 3, 2005, and was described as
              the oldest continuously operating aquarium in North America until it closed for lack of funding.
            </p>
            <p>
              In 2007, Vance Patrick and Jennifer Boardman were handed the keys, and with Friends of Belle Isle
              Aquarium began organizing volunteers. In 2012 the Belle Isle Conservancy united Friends of Belle Isle
              Aquarium with three other nonprofits on the island. That July, the first Michigan Glass Project was held
              to raise money for the aquarium’s revitalization.
            </p>
            <p>
              On the 108th anniversary of the aquarium’s original opening, the building reopened. The Project directed
              its efforts to the aquarium every year from 2012 until 2014. The beneficiaries page says you can visit
              the aquarium three days a week.
            </p>
            <p>
              <TextLink href="https://www.belleisleconservancy.org/bia">Belle Isle Aquarium</TextLink>
            </p>
          </Prose>
        </Wrap>
      </Band>
    </Layout>
  );
}

const Check = styled.figure`
  margin: 28px 0;
  img {
    width: 100%;
    max-height: 640px;
    object-fit: cover;
    border-radius: 16px;
  }
  figcaption {
    margin-top: 8px;
    color: ${({ theme }) => theme.muted};
    font-size: 0.92rem;
  }
`;

const Years = styled.ol`
  list-style: none;
  margin: 22px 0;
  padding: 0;
  display: grid;
  gap: 12px;

  li {
    display: grid;
    grid-template-columns: 72px 1fr;
    gap: 12px;
  }

  strong {
    color: ${({ theme }) => theme.teal};
  }

  span {
    color: ${({ theme }) => theme.muted};
  }
`;

const Band = styled.section`
  padding: 64px 0 80px;
  background: ${({ theme }) => theme.surface};

  h2 {
    margin: 8px 0 16px;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 560;
  }
`;
