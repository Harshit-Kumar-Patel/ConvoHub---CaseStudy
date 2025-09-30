import { Hero } from './sections/Hero'
import { Background } from './sections/Background'
import { Goals } from './sections/Goals'
import { Features } from './sections/Features'
import { Vision } from './sections/Vision'
import { Tradeoffs } from './sections/Tradeoffs'
import { Research } from './sections/Research'
import { Closing } from './sections/Closing'
import { Navbar } from './components/Navbar'
import { Divider } from './components/Divider'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <div id="overview"><Hero /></div>
        <Divider />
        <div id="background"><Background /></div>
        <Divider />
        <div id="goals"><Goals /></div>
        <Divider />
        <div id="features"><Features /></div>
        <Divider />
        <div id="vision"><Vision /></div>
        <Divider />
        <div id="tradeoffs"><Tradeoffs /></div>
        <Divider />
        <div id="research"><Research /></div>
        <Divider />
        <div id="outcome"><Closing /></div>
      </main>
    </div>
  )
}
