import Header from './components/Header';
import Hero from './components/Hero';
import TrustIndicators from './components/TrustIndicators';
import MarketsAccess from './components/MarketsAccess';
import JoinTraders from './components/JoinTraders';
import OurMarkets from './components/OurMarkets';
import EmpowerTrading from './components/EmpowerTrading';
import SeamlessWithdrawals from './components/SeamlessWithdrawals';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import DailyUpdatesSection from './components/DailyUpdatesSection';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <TrustIndicators />
      <MarketsAccess />
      <JoinTraders />
      <OurMarkets />
      <EmpowerTrading />
      <SeamlessWithdrawals />
      <DailyUpdatesSection />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
