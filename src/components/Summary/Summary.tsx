import { useTranslation } from 'react-i18next';
import { useServicesStore } from '../../store/useServicesStore';
import {
  Summary,
  SummaryTitle,
  Divider,
  SelectedList,
  EmptyState,
  SelectedItem,
  SelectedName,
  Remove,
  Total,
  OrderButton
} from './Summary.styles';
import type { FC } from 'react';

const SummaryBlock: FC = () => {
  const { t } = useTranslation();
  const { selected, toggleService, total } = useServicesStore();

  return (
    <Summary>
      <SummaryTitle>{t('total')}</SummaryTitle>
      <Divider />
      <SelectedList>
        {selected.length === 0 && <EmptyState>{t('empty')}</EmptyState>}

        {selected.map(item => (
          <SelectedItem key={item.id}>
            <SelectedName>{t(`services.${item.key}`)}</SelectedName>
            <Remove onClick={() => toggleService(item)}>×</Remove>
          </SelectedItem>
        ))}
      </SelectedList>
      <Divider />
      <Total>
        {t('totalSum')}: <strong>{total()} ₽</strong>
      </Total>
      <OrderButton
        disabled={!selected.length}
        onClick={() => {
          alert(`${t('alert')} ${total()} ₽`);
        }}
      >
        {t('order')}
      </OrderButton>
    </Summary>
  );
};

export default SummaryBlock;
