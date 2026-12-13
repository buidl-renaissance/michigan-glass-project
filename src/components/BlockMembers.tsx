import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { SELF_SLUG } from '@/content';

const REGISTRY_BLOCK_URL =
  'https://registry.builddetroit.xyz/api/registry/blocks/russell-industrial-center';

interface BlockMember {
  slug: string;
  name: string;
  websiteUrl: string;
  logoUrl: string;
}

const Block = styled.section`
  margin-top: 28px;
  padding-top: 28px;
  border-top: 1px solid ${({ theme }) => theme.line};
  text-align: center;
`;

const Title = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-weight: 500;
  font-size: clamp(1.45rem, 3vw, 2rem);
  letter-spacing: -0.03em;
`;

const Kicker = styled.span`
  display: block;
  margin-top: 8px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.teal};
`;

const Row = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px 28px;
  margin-top: 18px;
`;

const Tile = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 104px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};

  &:hover span:first-of-type {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.teal};
    outline-offset: 4px;
    border-radius: 16px;
  }
`;

const Icon = styled.span`
  display: block;
  width: 66px;
  height: 66px;
  margin-bottom: 6px;
  border-radius: 14px;
  border: 1px solid #8b5cf6;
  overflow: hidden;
  transition: transform 0.15s ease;

  img {
    display: block;
    width: 66px;
    height: 66px;
    object-fit: cover;
  }
`;

const Name = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
`;

function isSelf(member: BlockMember) {
  if (member.slug === SELF_SLUG) return true;
  try {
    return new URL(member.websiteUrl).hostname === 'michigan-glass-project.vercel.app';
  } catch {
    return false;
  }
}

export function BlockMembers() {
  const [members, setMembers] = useState<BlockMember[]>([]);

  useEffect(() => {
    let cancel = false;
    fetch(REGISTRY_BLOCK_URL)
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((data: { block?: { members?: BlockMember[] } }) => {
        if (cancel) return;
        const list = data.block?.members ?? [];
        setMembers(list.filter((member) => member.logoUrl && !isSelf(member)));
      })
      .catch(() => {
        if (!cancel) setMembers([]);
      });
    return () => {
      cancel = true;
    };
  }, []);

  if (!members.length) return null;

  return (
    <Block>
      <Title>Russell Industrial Center</Title>
      <Kicker>Block Members</Kicker>
      <Row aria-label="Block Members">
        {members.map((member) => (
          <Tile key={member.slug} href={member.websiteUrl}>
            <Icon aria-hidden="true">
              <img src={member.logoUrl} alt="" width={66} height={66} />
            </Icon>
            <Name>{member.name}</Name>
          </Tile>
        ))}
      </Row>
    </Block>
  );
}
