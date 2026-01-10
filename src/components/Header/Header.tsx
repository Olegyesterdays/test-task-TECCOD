import { useTranslation } from 'react-i18next';
import {
  Header,
  HeaderLeft,
  Plane,
  Title,
  LangWrapper,
  LangTrigger,
  LangValue,
  Chevron,
  LangMenu,
  LangOption
} from './Header.styles';
import { useState, useRef, useEffect, type FC } from 'react';

const HeaderBlock: FC = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const changeLanguage = (lng: 'ru' | 'en') => {
    i18n.changeLanguage(lng);
    setOpen(false);
  };

  const currentLabel = i18n.language === 'ru' ? 'RU' : 'EN';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <Header>
      <HeaderLeft>
        <Plane>✈️</Plane>
        <Title>{t('title')}</Title>
      </HeaderLeft>

      <LangWrapper ref={wrapperRef}>
        <LangTrigger type="button" onClick={() => setOpen(v => !v)}>
          <LangValue>{currentLabel}</LangValue>
          <Chevron open={open}>▾</Chevron>
        </LangTrigger>

        {open && (
          <LangMenu>
            <LangOption type="button" active={i18n.language === 'ru'} onClick={() => changeLanguage('ru')}>
              RU
            </LangOption>
            <LangOption type="button" active={i18n.language === 'en'} onClick={() => changeLanguage('en')}>
              EN
            </LangOption>
          </LangMenu>
        )}
      </LangWrapper>
    </Header>
  );
};

export default HeaderBlock;
