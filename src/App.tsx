import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type PetType = 'pes' | 'kočka' | 'jiný mazlíček'
type Energy = 'gaučový stratég' | 'vyrovnaný průzkumník' | 'tornádo radosti'
type Social = 'introvert' | 'selektivní VIP hostitel' | 'hvězda každé návštěvy'

type PetForm = {
  name: string
  type: PetType
  age: string
  favorite: string
  quirk: string
  energy: Energy
  social: Social
  careGoal: string
}

type Result = {
  title: string
  archetype: string
  score: number
  summary: string
  vibeTags: string[]
  careTips: string[]
  productSlots: string[]
  shareText: string
}

const initialForm: PetForm = {
  name: 'Mango',
  type: 'pes',
  age: '3',
  favorite: 'ukrást ponožku a tvářit se neviditelně',
  quirk: 'dramatic sighs, když se večeře opozdí o 11 sekund',
  energy: 'tornádo radosti',
  social: 'hvězda každé návštěvy',
  careGoal: 'víc mentální stimulace bez zničení gauče',
}

const archetypes = [
  {
    key: 'chaos',
    title: 'Ředitel/ka Chaosu s hebkým PR oddělením',
    archetype: 'Pop-star tour manager energy',
    tags: ['drama', 'rychlé tlapky', 'hlasitý fanclub'],
  },
  {
    key: 'zen',
    title: 'Zenový Vládce Gauče',
    archetype: 'Luxury spa director vibe',
    tags: ['klid', 'měkké polštáře', 'tiché souzení'],
  },
  {
    key: 'detective',
    title: 'Hlavní Inspektor Domácnosti',
    archetype: 'Cozy mystery detective style',
    tags: ['čmuchání', 'strategie', 'kontrola kvality'],
  },
  {
    key: 'royal',
    title: 'Královský Kurátor Komfortu',
    archetype: 'Red-carpet minimalist mood',
    tags: ['elegance', 'výběrové mazlení', 'prémiové nároky'],
  },
]

const careBase = {
  dog: ['10 minut čichací hry před procházkou', 'rotovat hračky po 3 dnech', 'odměňovat klid stejně jako akci'],
  cat: ['vyšší pozorovací místo u okna', 'krátké lovecké hry 2× denně', 'schovat pamlsky do puzzle misky'],
  other: ['stabilní rutina a jemné enrichment úkoly', 'sledovat změny apetitu a aktivity', 'bezpečný kout bez rušení'],
}

function generateResult(form: PetForm): Result {
  const text = `${form.name} ${form.favorite} ${form.quirk} ${form.careGoal}`.toLowerCase()
  const energyScore = form.energy === 'tornádo radosti' ? 33 : form.energy === 'vyrovnaný průzkumník' ? 20 : 9
  const socialScore = form.social === 'hvězda každé návštěvy' ? 27 : form.social === 'selektivní VIP hostitel' ? 18 : 8
  const quirkScore = Math.min(29, form.quirk.length + form.favorite.length)
  const score = Math.min(98, 37 + energyScore + socialScore + Math.floor(quirkScore / 3))

  let pick = archetypes[2]
  if (form.energy === 'tornádo radosti') pick = archetypes[0]
  if (form.energy === 'gaučový stratég') pick = archetypes[1]
  if (form.social === 'selektivní VIP hostitel' || text.includes('král') || text.includes('okno')) pick = archetypes[3]

  const name = form.name.trim() || 'Tvůj mazlíček'
  const speciesTips = form.type === 'pes' ? careBase.dog : form.type === 'kočka' ? careBase.cat : careBase.other
  const careTips = [
    speciesTips[0],
    `Cíl týdne: ${form.careGoal || 'jeden malý rituál navíc'}.`,
    form.energy === 'tornádo radosti'
      ? 'Přidat krátké hlavolamy před největší dávkou energie.'
      : 'Podpořit bezpečný odpočinek a předvídatelné signály.',
  ]

  return {
    title: `${name}: ${pick.title}`,
    archetype: pick.archetype,
    score,
    summary: `${name} kombinuje styl „${form.favorite || 'miluju malé rituály'}“ s podpisovým chováním „${form.quirk || 'mám tajemství'}“. Výsledek je mazlíček, který nechce jen péči — chce vlastní brand.` ,
    vibeTags: [...pick.tags, form.type, form.social],
    careTips,
    productSlots: [
      'Affiliate slot: čichací/puzzle hračka podle energie',
      'Affiliate slot: pohodlný pelech nebo vyvýšené místo',
      'Ad slot: etické krmivo, pojištění nebo lokální služby',
    ],
    shareText: `Můj výsledek z Pet Personality Lab: ${name} je „${pick.title}“ (${score}% match). ${pick.archetype}.`,
  }
}

function App() {
  const [form, setForm] = useState<PetForm>(initialForm)
  const [result, setResult] = useState<Result>(() => generateResult(initialForm))
  const [copied, setCopied] = useState(false)

  const previewTone = useMemo(() => {
    if (form.energy === 'tornádo radosti') return 'Explozivní radost + silná potřeba enrichmentu.'
    if (form.energy === 'gaučový stratég') return 'Low-key elegance, vysoký komfortní standard.'
    return 'Vyrovnaná osobnost s detektivním potenciálem.'
  }, [form.energy])

  const update = (key: keyof PetForm, value: string) => setForm((prev) => ({ ...prev, [key]: value }))

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setCopied(false)
    setResult(generateResult(form))
    document.getElementById('result')?.scrollIntoView({ behavior: 'smooth' })
  }

  const copyShare = async () => {
    await navigator.clipboard?.writeText(result.shareText)
    setCopied(true)
  }

  return (
    <main>
      <nav className="topbar" aria-label="Hlavní navigace">
        <strong>🐾 Pet Personality Lab</strong>
        <a href="#lab">Spustit test</a>
        <a href="#faq">FAQ</a>
        <a href="#privacy">Disclosure</a>
      </nav>

      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Zábavný personality test pro psy, kočky i malé domácí legendy</p>
          <h1>Objev osobnost svého mazlíčka za 90 sekund.</h1>
          <p className="lead">Vyplň pár indicií a dostaneš hravý archetyp, sdílitelnou kartičku, doporučení péče a transparentní prostor pro budoucí affiliate/ad monetizaci.</p>
          <div className="hero-actions">
            <a className="button primary" href="#lab">Začít lab test</a>
            <a className="button ghost" href="#articles">SEO nápady</a>
          </div>
        </div>
        <aside className="hero-card" aria-label="Ukázka výsledku">
          <div className="pet-orbit">🐶</div>
          <span className="badge">Ukázkový match 94%</span>
          <h2>Ředitel/ka Chaosu</h2>
          <p>Pro mazlíčky, kteří mají energii festivalového headlinera a management domácnosti pod kontrolou.</p>
        </aside>
      </section>

      <section className="trust-strip" aria-label="Hodnoty produktu">
        <span>Bez právně rizikových celebrit</span>
        <span>Žádné klamavé kliky</span>
        <span>Transparentní reklama</span>
      </section>

      <section id="lab" className="lab-grid">
        <form className="panel form-panel" onSubmit={onSubmit}>
          <p className="eyebrow">Laboratorní vstup</p>
          <h2>Řekni nám o mazlíčkovi</h2>
          <label>Jméno<input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Bublina" /></label>
          <div className="split">
            <label>Druh<select value={form.type} onChange={(e) => update('type', e.target.value)}><option>pes</option><option>kočka</option><option>jiný mazlíček</option></select></label>
            <label>Věk<input value={form.age} onChange={(e) => update('age', e.target.value)} placeholder="např. 4" /></label>
          </div>
          <label>Oblíbená aktivita<input value={form.favorite} onChange={(e) => update('favorite', e.target.value)} /></label>
          <label>Nejvtipnější zvláštnost<textarea value={form.quirk} onChange={(e) => update('quirk', e.target.value)} rows={3} /></label>
          <div className="split">
            <label>Energie<select value={form.energy} onChange={(e) => update('energy', e.target.value)}><option>gaučový stratég</option><option>vyrovnaný průzkumník</option><option>tornádo radosti</option></select></label>
            <label>Social vibe<select value={form.social} onChange={(e) => update('social', e.target.value)}><option>introvert</option><option>selektivní VIP hostitel</option><option>hvězda každé návštěvy</option></select></label>
          </div>
          <label>Cíl péče / problém k řešení<input value={form.careGoal} onChange={(e) => update('careGoal', e.target.value)} /></label>
          <label className="upload-ish">Fotka mazlíčka (MVP placeholder)<input type="file" accept="image/*" disabled /><small>V lokálním MVP bez uploadu. Slot připraven pro budoucí photo-card generátor.</small></label>
          <button className="button primary full" type="submit">Vygenerovat osobnost</button>
        </form>

        <div id="result" className="panel result-panel">
          <p className="eyebrow">Živý náhled: {previewTone}</p>
          <div className="share-card">
            <div className="card-top"><span>🐾</span><strong>{result.score}% match</strong></div>
            <h2>{result.title}</h2>
            <p className="archetype">{result.archetype}</p>
            <p>{result.summary}</p>
            <div className="tags">{result.vibeTags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
          </div>
          <div className="result-columns">
            <div><h3>Doporučení péče</h3><ul>{result.careTips.map((tip) => <li key={tip}>{tip}</li>)}</ul></div>
            <div><h3>Monetizační sloty</h3><ul>{result.productSlots.map((slot) => <li key={slot}>{slot}</li>)}</ul></div>
          </div>
          <button className="button ghost full" onClick={copyShare} type="button">{copied ? 'Zkopírováno ✓' : 'Zkopírovat share text'}</button>
        </div>
      </section>

      <section className="ad-demo" aria-label="Ukázka reklamních ploch">
        <div><strong>Native ad placeholder</strong><p>„Doporučeno pro enrichment“ — jasně označená reklama, bez zamaskovaných CTA.</p></div>
        <div><strong>Affiliate module</strong><p>3 produkty podle výsledku, s disclosure a možností zavřít/ignorovat.</p></div>
        <div><strong>Email lead magnet</strong><p>Dobrovolný checklist péče, žádné předvyplněné souhlasy.</p></div>
      </section>

      <section id="articles" className="content-section">
        <p className="eyebrow">SEO a content engine</p>
        <h2>Ukázkové článkové titulky</h2>
        <div className="article-grid">
          {['Co o psí osobnosti prozradí oblíbená hračka?', 'Kočičí archetypy: proč některé kočky milují publikum a jiné VIP klid', '10 enrichment nápadů pro mazlíčky s vysokou energií', 'Jak vybrat pelech podle temperamentu mazlíčka', 'Personality test pro mazlíčka: zábava, ne diagnóza', 'Transparentní affiliate doporučení v pet obsahu'].map((title) => <article key={title}>{title}</article>)}
        </div>
      </section>

      <section id="faq" className="content-section two-col">
        <div><h2>FAQ</h2><details open><summary>Je to veterinární rada?</summary><p>Ne. Výsledek je zábavný a edukační. Zdravotní změny řeš s veterinářem.</p></details><details><summary>Proč žádné celebrity?</summary><p>Používáme obecné „style/vibe“ archetypy, abychom se vyhnuli právním a reputačním rizikům.</p></details></div>
        <div id="privacy"><h2>Privacy & ad disclosure</h2><p>Lokální MVP nikam neposílá data ani fotky. Budoucí reklamy/affiliate odkazy mají být jasně označené, bez dark patterns, falešné scarcity nebo klamavých tlačítek.</p></div>
      </section>
    </main>
  )
}

export default App
