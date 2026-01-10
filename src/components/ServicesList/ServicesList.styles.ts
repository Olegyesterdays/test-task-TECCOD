import styled from 'styled-components';

export const ServicesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
`;

export const ServiceCard = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
`;

export const Left = styled.div`
  display: grid;
  grid-template-columns: 32px 1fr;
  align-items: center;
  column-gap: 12px;
`;

export const Icon = styled.div`
  font-size: 26px;
  width: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Name = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1f3b64;
  flex: 1;
  min-width: 0;
  word-break: break-word;
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
`;

export const Price = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #1f3b64;
  min-width: 90px;
  text-align: right;
  white-space: nowrap;
`;

export const AddButton = styled.button<{ active?: boolean }>`
  background: ${({ active }) => (active ? '#b0c9f1' : 'linear-gradient(180deg, #3d8df2, #1f6fd8)')};
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;
