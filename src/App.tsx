import HeaderBlock from './components/Header/Header';
import ServicesListBlock from './components/ServicesList/ServicesList';
import SummaryBlock from './components/Summary/Summary';
import { Page, Container } from './layout';
import './styles/index.css';
import './language/index';
const App: React.FC = () => {
  return (
    <Page>
      <Container>
        <HeaderBlock />
        <ServicesListBlock />
        <SummaryBlock />
      </Container>
    </Page>
  );
};

export default App;
