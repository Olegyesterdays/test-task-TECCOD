import { useTranslation } from 'react-i18next';
import { useServicesStore } from '../../store/useServicesStore';
import { ServicesList, ServiceCard, Left, Icon, Name, Right, Price, AddButton } from './ServicesList.styles';
import type { FC } from 'react';

const ServicesListBlock: FC = () => {
  const { t } = useTranslation();
  const { services, selected, toggleService } = useServicesStore();

  return (
    <ServicesList>
      {services.map(service => {
        const isActive = selected.some(s => s.id === service.id);
        return (
          <ServiceCard key={service.id}>
            <Left>
              <Icon>{service.icon}</Icon>
              <Name>{t(`services.${service.key}`)}</Name>
            </Left>
            <Right>
              <Price>{service.price} ₽</Price>
              <AddButton onClick={() => toggleService(service)} active={isActive}>
                {isActive ? t('added') : t('add')}
              </AddButton>
            </Right>
          </ServiceCard>
        );
      })}
    </ServicesList>
  );
};

export default ServicesListBlock;
