import styled from 'styled-components';

export const Summary = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 20px 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
`;

export const SummaryTitle = styled.h2`
  font-size: 20px;
  color: #1f3b64;
  margin: 0 0 12px 0;
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid #d8e2f1;
  margin: 12px 0;
`;

export const SelectedList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const EmptyState = styled.div`
  font-size: 14px;
  color: #6b86b3;
  padding: 8px 0;
`;

export const SelectedItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 15px;
  color: #1f3b64;
`;

export const SelectedName = styled.span`
  flex: 1;
`;

export const Remove = styled.button`
  background: #edf3ff;
  border: 1px solid #b7c9ea;
  border-radius: 6px;
  width: 28px;
  height: 28px;
  cursor: pointer;
  color: #4f6fa6;
  font-size: 16px;

  &:hover {
    background: #e1ebff;
  }
`;

export const Total = styled.div`
  font-size: 16px;
  color: #1f3b64;
  margin: 12px 0 16px;
`;

export const OrderButton = styled.button`
  width: 100%;
  background: linear-gradient(180deg, #3d8df2, #1f6fd8);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 14px 0;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
