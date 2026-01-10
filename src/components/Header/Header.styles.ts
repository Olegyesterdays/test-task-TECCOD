import styled from 'styled-components';

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
`;

export const Plane = styled.div`
  font-size: 32px;
  margin-right: 12px;
`;

export const Title = styled.h1`
  font-size: 24px;
  color: #1f3b64;
  margin: 0;
`;

export const LangWrapper = styled.div`
  position: relative;
`;

export const LangTrigger = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 56px;
  background: linear-gradient(180deg, #3d8df2, #1f6fd8);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    opacity: 0.95;
  }
`;

export const LangValue = styled.span`
  display: inline-block;
  min-width: 20px;
  text-align: center;
`;

export const Chevron = styled.span<{ open: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  transform: ${({ open }) => (open ? 'rotate(180deg)' : 'rotate(0deg)')};
`;

export const LangMenu = styled.div`
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  padding: 6px;
  min-width: 56px;
  z-index: 10;
`;

export const LangOption = styled.button<{ active?: boolean }>`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ active }) => (active ? '#edf3ff' : 'transparent')};
  color: ${({ active }) => (active ? '#1f6fd8' : '#1f3b64')};
  border: none;
  border-radius: 6px;
  padding: 6px 8px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    background: #edf3ff;
  }
`;
