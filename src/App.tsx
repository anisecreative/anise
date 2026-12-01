import { Hero, Marquee, About, Services, HowItWorks, ClientShowcase, Contact, Footer, FloatCta } from './sections'
export default function App() {
  return (
    <div className="bg-ink" style={{ overflowX: 'clip' }}>
      <main><Hero /><Marquee /><About /><Services /><HowItWorks /><ClientShowcase /><Contact /></main>
      <Footer /><FloatCta />
    </div>
  )
}
