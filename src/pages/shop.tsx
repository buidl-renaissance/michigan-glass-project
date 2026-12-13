import styled from 'styled-components';
import { Layout } from '@/components/Layout';
import { Button, Kicker, Lead, PageTitle, Section, Wrap } from '@/components/ui';
import { products, shopBlurb } from '@/content';

export default function ShopPage() {
  return (
    <Layout
      title="Shop"
      description="Merch and glass pieces from the Michigan Glass Project shop. Purchases support art that gives back."
    >
      <Section>
        <Wrap>
          <Kicker>The MGP shop</Kicker>
          <PageTitle>Bestsellers</PageTitle>
          <Lead>{shopBlurb}</Lead>
          <Lead>Prices below are the ones published on the shop. Checkout stays on the Michigan Glass Project shop.</Lead>
          <Button href="https://www.themichiganglassproject.com/mgp-shop">Open the shop</Button>
          <List>
            {products.map((product) => (
              <Item key={product.name} href={product.href}>
                <div>
                  <strong>{product.name}</strong>
                  {product.note ? <em>{product.note}</em> : null}
                </div>
                <span>{product.price}</span>
              </Item>
            ))}
          </List>
        </Wrap>
      </Section>
    </Layout>
  );
}

const List = styled.div`
  display: grid;
  gap: 10px;
  margin-top: 28px;
`;

const Item = styled.a`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.line};
  text-decoration: none;
  color: inherit;

  em {
    display: block;
    font-style: normal;
    color: ${({ theme }) => theme.muted};
    font-size: 0.88rem;
  }

  span {
    color: ${({ theme }) => theme.teal};
    font-weight: 750;
    white-space: nowrap;
  }

  &:hover {
    border-color: ${({ theme }) => theme.teal};
  }
`;
