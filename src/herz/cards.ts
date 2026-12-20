import { LUT } from '../data/make'
import type { Depth, HerzCard, Theme, ThemeId } from './types'

export const THEMES: Theme[] = [
  { id: 'glaube', name: 'Glaube & Gebet', icon: '🙏' },
  { id: 'bibel', name: 'Bibel ganz persönlich', icon: '📖' },
  { id: 'ehe', name: 'Ehe & Alltag', icon: '💍' },
  { id: 'erinnerungen', name: 'Erinnerungen', icon: '📸' },
  { id: 'zukunft', name: 'Träume & Zukunft', icon: '🌅' },
  { id: 'gemeinde', name: 'Gemeinde & Dienst', icon: '⛪' },
  { id: 'lustig', name: 'Lustiges', icon: '😄' },
]
export const THEME_BY_ID = new Map(THEMES.map((t) => [t.id, t]))

// Bibelverse nach Luther 1912 (gemeinfrei). Text wird mit `npm run check` gegen den Bibeltext geprüft;
// Buch/Kapitel/Vers in qt nach der Zählung der Textdatei.
const V = {
  zwei: { ref: 'Prediger 4,9', text: 'So ist’s ja besser zwei als eins', qt: LUT(21, 4, 9) },
  schnur: { ref: 'Prediger 4,12', text: 'eine dreifältige Schnur reißt nicht leicht entzwei', qt: LUT(21, 4, 12) },
  liebe: { ref: '1. Korinther 13,4', text: 'Die Liebe ist langmütig und freundlich', qt: LUT(46, 13, 4) },
  vergeben: {
    ref: 'Epheser 4,32',
    text: 'Seid aber untereinander freundlich, herzlich und vergebet einer dem andern, gleichwie Gott euch auch vergeben hat in Christo.',
    qt: LUT(49, 4, 32),
  },
  tag: { ref: 'Psalm 118,24', text: 'Dies ist der Tag, den der HERR macht; lasset uns freuen und fröhlich darinnen sein.', qt: LUT(19, 118, 24) },
  freund: { ref: 'Sprüche 17,17', text: 'Ein Freund liebt allezeit', qt: LUT(20, 17, 17) },
  dankbar: { ref: '1. Thessalonicher 5,18', text: 'seid dankbar in allen Dingen', qt: LUT(52, 5, 18) },
  sorget: {
    ref: 'Philipper 4,6',
    text: 'Sorget nichts! sondern in allen Dingen lasset eure Bitten im Gebet und Flehen mit Danksagung vor Gott kund werden.',
    qt: LUT(50, 4, 6),
  },
  befiehl: { ref: 'Psalm 37,5', text: 'Befiehl dem HERRN deine Wege und hoffe auf ihn; er wird’s wohl machen', qt: LUT(19, 37, 5) },
  gedanken: {
    ref: 'Jeremia 29,11',
    text: 'Denn ich weiß wohl, was ich für Gedanken über euch habe, spricht der HERR: Gedanken des Friedens und nicht des Leidens',
    qt: LUT(24, 29, 11),
  },
  wasser: { ref: 'Hoheslied 8,7', text: 'daß auch viele Wasser nicht mögen die Liebe auslöschen', qt: LUT(22, 8, 7) },
  mitten: {
    ref: 'Matthäus 18,20',
    text: 'Denn wo zwei oder drei versammelt sind in meinem Namen, da bin ich mitten unter ihnen.',
    qt: LUT(40, 18, 20),
  },
  last: { ref: 'Galater 6,2', text: 'Einer trage des andern Last', qt: LUT(48, 6, 2) },
  gabe: { ref: '1. Petrus 4,10', text: 'Und dienet einander, ein jeglicher mit der Gabe, die er empfangen hat', qt: LUT(60, 4, 10) },
  aufnehmen: { ref: 'Römer 15,7', text: 'Darum nehmet euch untereinander auf, gleichwie euch Christus hat aufgenommen', qt: LUT(45, 15, 7) },
  lobe: { ref: 'Psalm 103,2', text: 'Lobe den HERRN, meine Seele, und vergiß nicht, was er dir Gutes getan hat', qt: LUT(19, 103, 2) },
  allein: { ref: '1. Mose 2,18', text: 'Es ist nicht gut, daß der Mensch allein sei', qt: LUT(1, 2, 18) },
  linde: { ref: 'Sprüche 15,1', text: 'Eine linde Antwort stillt den Zorn', qt: LUT(20, 15, 1) },
  hoeren: { ref: 'Jakobus 1,19', text: 'ein jeglicher Mensch sei schnell, zu hören, langsam aber, zu reden', qt: LUT(59, 1, 19) },
  zuerst: { ref: '1. Johannes 4,19', text: 'Lasset uns ihn lieben; denn er hat uns zuerst geliebt.', qt: LUT(62, 4, 19) },
  wunderbar: { ref: 'Psalm 139,14', text: 'Ich danke dir dafür, daß ich wunderbar gemacht bin', qt: LUT(19, 139, 14) },
  namen: { ref: 'Jesaja 43,1', text: 'Fürchte dich nicht, denn ich habe dich erlöst; ich habe dich bei deinem Namen gerufen; du bist mein!', qt: LUT(23, 43, 1) },
  morgen: { ref: 'Matthäus 6,34', text: 'Darum sorgt nicht für den andern Morgen', qt: LUT(40, 6, 34) },
  alles: { ref: '1. Korinther 16,14', text: 'Alle eure Dinge lasset in der Liebe geschehen!', qt: LUT(46, 16, 14) },
  band: {
    ref: 'Kolosser 3,14',
    text: 'Über alles aber ziehet an die Liebe, die da ist das Band der Vollkommenheit.',
    qt: LUT(51, 3, 14),
  },
} satisfies Record<string, HerzCard['verse']>

/** Vers auf dem Abschlussbildschirm */
export const CLOSING_VERSE = V.band

type Row = { d: Depth; q: string; o?: [string, string, string, string]; i?: string; v?: keyof typeof V }
const L = 'locker' as const
const T = 'tief' as const

/** IDs bleiben stabil, solange neue Karten nur hinten angehängt werden. */
function make(theme: ThemeId, rows: Row[]): HerzCard[] {
  return rows.map((r, n) => ({
    id: `${theme}-${n + 1}`,
    theme,
    depth: r.d,
    q: r.q,
    options: r.o,
    impulse: r.i,
    verse: r.v ? V[r.v] : undefined,
  }))
}

const glaube = make('glaube', [
  { d: L, q: 'Wann betest du am liebsten?', o: ['Gleich morgens', 'Unterwegs, zwischendurch', 'Abends vor dem Einschlafen', 'Gemeinsam mit anderen'], i: 'Wann könntet ihr diese Woche zusammen beten?' },
  { d: L, q: 'Welches Lied singst du gerade am liebsten im Gottesdienst?', i: 'Summt oder singt euch gegenseitig ein Stück vor.' },
  { d: L, q: 'Wo fühlst du dich Gott am nächsten?', o: ['In der Natur', 'Beim Lobpreis', 'In der Stille zu Hause', 'Im Gespräch mit anderen Christen'] },
  { d: L, q: 'Was hilft dir am meisten, deine stille Zeit durchzuhalten?', o: ['Eine feste Uhrzeit', 'Ein Bibelleseplan', 'Ein Lieblingsplatz', 'Eine App oder ein Andachtsbuch'] },
  { d: L, q: 'Wofür hast du Gott diese Woche gedankt?', i: 'Erzählt einander eine Gebetserhörung aus letzter Zeit.', v: 'dankbar' },
  { d: L, q: 'Welche Eigenschaft Gottes begeistert dich gerade am meisten?', o: ['Seine Treue', 'Seine Gnade', 'Seine Allmacht', 'Seine Geduld'] },
  { d: L, q: 'Wie betest du am liebsten?', o: ['Frei mit eigenen Worten', 'Laut', 'Mit einer Gebetsliste', 'Mit Liedern'] },
  { d: L, q: 'Welcher Name oder Titel Jesu bedeutet dir besonders viel?', i: 'Warum gerade dieser?' },
  { d: L, q: 'Welches christliche Buch (außer der Bibel) hat dich am meisten geprägt?' },
  { d: L, q: 'Wofür betest du am häufigsten?', o: ['Für unsere Familie', 'Für Freunde, die Jesus nicht kennen', 'Für mich selbst und meinen Alltag', 'Für die Gemeinde'], i: 'Gibt es etwas, wofür ihr ab jetzt gemeinsam beten wollt?' },
  { d: L, q: 'Was ist für dich der schönste Moment im Kirchenjahr?', o: ['Weihnachten', 'Karfreitag und Ostern', 'Pfingsten', 'Erntedank'] },
  { d: L, q: 'Was würdest du Jesus als Erstes fragen, wenn du ihn heute treffen könntest?' },
  { d: L, q: 'Wann ist dir der Glaube persönlich wichtig geworden?', i: 'Erzählt euch, wer euch damals geholfen hat.', v: 'namen' },
  { d: T, q: 'In welcher schweren Zeit hast du Gottes Hilfe besonders erlebt?', i: 'Nehmt euch Zeit, einander davon zu erzählen – und dankt gemeinsam dafür.', v: 'lobe' },
  { d: T, q: 'Wo fällt es dir gerade schwer, Gott zu vertrauen?', i: 'Wie kann dein Partner dich dabei unterstützen?', v: 'sorget' },
  { d: T, q: 'Welche Frage an Gott trägst du schon lange mit dir herum?' },
  { d: T, q: 'Was möchtest du im Glauben noch lernen?', o: ['Mehr Geduld', 'Mutiger von Jesus erzählen', 'Treuer in der Stille sein', 'Mehr vertrauen statt sorgen'] },
  { d: T, q: 'Wobei wünschst du dir, dass wir mehr gemeinsam glauben?', o: ['Zusammen beten', 'Zusammen Bibel lesen', 'Zusammen anderen dienen', 'Über Glaubensfragen reden'], i: 'Was wäre ein kleiner erster Schritt?', v: 'mitten' },
  { d: T, q: 'Welcher Mensch hat deinen Glauben am stärksten geprägt?', i: 'Was habt ihr von dieser Person gelernt?' },
  { d: T, q: 'Wofür möchtest du, dass dein Partner gerade für dich betet?', i: 'Betet jetzt gleich füreinander, wenn ihr mögt.', v: 'last' },
])

const bibel = make('bibel', [
  { d: L, q: 'Was ist dein Lieblingsvers?', i: 'Lest euch eure Lieblingsverse gegenseitig vor.' },
  { d: L, q: 'Welches Buch der Bibel liest du am liebsten?' },
  { d: L, q: 'Welche biblische Person würdest du am liebsten einmal treffen?' },
  { d: L, q: 'Welcher Psalm bedeutet dir am meisten?' },
  { d: L, q: 'Welches Gleichnis Jesu magst du am liebsten?', o: ['Der verlorene Sohn', 'Der barmherzige Samariter', 'Das verlorene Schaf', 'Der Sämann'] },
  { d: L, q: 'Mit welcher biblischen Person kannst du dich am meisten identifizieren?', o: ['Petrus – spontan und mit Herz', 'Martha – packt an', 'Maria – hört lieber zu', 'Thomas – will es genau wissen'], i: 'Seht ihr euch gegenseitig auch so?' },
  { d: L, q: 'Welche Geschichte aus der Bibel hast du als Kind am liebsten gehört?' },
  { d: L, q: 'Welches Wunder hättest du am liebsten live miterlebt?', o: ['Die Teilung des Meeres', 'Die Speisung der Fünftausend', 'Jesus geht auf dem Wasser', 'Die Auferweckung des Lazarus'] },
  { d: L, q: 'Welche Bibelübersetzung liest du am liebsten?' },
  { d: L, q: 'Wie liest du am liebsten in der Bibel?', o: ['Gedruckt mit Stift und Markierungen', 'In einer App', 'Als Hörbibel', 'Gemeinsam mit anderen'] },
  { d: L, q: 'Welchen Ort aus der Bibel würdest du gern einmal besuchen?', o: ['Jerusalem', 'Den See Genezareth', 'Bethlehem', 'Den Berg Sinai'] },
  { d: L, q: 'Welcher König aus der Bibel fasziniert dich am meisten?', o: ['David', 'Salomo', 'Josia', 'Hiskia'] },
  { d: L, q: 'Welche Frau aus der Bibel beeindruckt dich am meisten?', o: ['Rut', 'Ester', 'Maria, die Mutter Jesu', 'Debora'] },
  { d: T, q: 'Welcher Bibelvers hat dir in einer schweren Zeit Halt gegeben?', i: 'Schreibt euch diesen Vers auf einen Zettel für den Kühlschrank.' },
  { d: T, q: 'Welche Bibelstelle verstehst du bis heute nicht richtig?', i: 'Vielleicht lest ihr sie diese Woche gemeinsam.' },
  { d: T, q: 'Welche Stelle in der Bibel fordert dich gerade am meisten heraus?' },
  { d: T, q: 'Welche Zusage Gottes möchtest du für unsere Ehe festhalten?', v: 'schnur' },
  { d: T, q: 'Welche Eigenschaft eines biblischen Ehepaars wünschst du dir für uns?', o: ['Die Treue von Boas und Rut', 'Die Gastfreundschaft von Aquila und Priszilla', 'Das Vertrauen von Abraham und Sara', 'Die Hingabe von Zacharias und Elisabeth'] },
  { d: T, q: 'Welcher Vers beschreibt am besten, was du dir für dein Leben wünschst?' },
  { d: T, q: 'Wenn du nur noch ein Buch der Bibel lesen dürftest – welches wäre es?' },
])

const ehe = make('ehe', [
  { d: L, q: 'Was ist für dich der perfekte gemeinsame Abend?', o: ['Gemütlich auf dem Sofa', 'Schön essen gehen', 'Zusammen spazieren', 'Freunde einladen'], i: 'Plant euren nächsten Abend genau so.' },
  { d: L, q: 'Wobei fühlst du dich von mir am meisten geliebt?', o: ['Wenn du mir etwas Liebes sagst', 'Wenn wir Zeit zu zweit haben', 'Wenn du mir hilfst', 'Bei Umarmungen und Nähe'], i: 'Was davon könnt ihr diese Woche einander schenken?', v: 'alles' },
  { d: L, q: 'Welche Hausarbeit machst du am wenigsten gern?', o: ['Putzen', 'Wäsche', 'Kochen', 'Aufräumen'] },
  { d: L, q: 'Was ist dein Lieblingsessen, das ich koche (oder kochen könnte)?' },
  { d: L, q: 'Was magst du an unserem Zuhause am meisten?' },
  { d: L, q: 'Wie verbringst du am liebsten einen freien Samstag?', o: ['Ausschlafen und gemütlich frühstücken', 'Ausflug in die Natur', 'Projekte im Haus oder Garten', 'Mit Freunden oder Familie'] },
  { d: L, q: 'Welche kleine Geste von mir freut dich im Alltag besonders?' },
  { d: L, q: 'Was ist dein liebster Ort für ein Date?' },
  { d: L, q: 'Was machst du morgens als Erstes?', o: ['Aufs Handy schauen', 'Kaffee oder Tee', 'Beten oder Bibel lesen', 'Noch fünf Minuten liegen bleiben'] },
  { d: L, q: 'Welcher Spitzname für mich gefällt dir am besten?' },
  { d: L, q: 'Wie entspannst du nach einem anstrengenden Tag am liebsten?', o: ['Allein und in Ruhe', 'Reden und erzählen', 'Bewegung oder Sport', 'Etwas Leckeres essen'], i: 'Wie könnt ihr euch an solchen Tagen gut unterstützen?' },
  { d: L, q: 'Was ist deine liebste gemeinsame Tradition von uns?' },
  { d: T, q: 'Was schätzt du an mir am meisten?', i: 'Sagt es einander jetzt noch einmal mit eigenen Worten.', v: 'liebe' },
  { d: T, q: 'Wann hast du dich in unserer Ehe besonders verstanden gefühlt?' },
  { d: T, q: 'Was brauchst du, wenn wir uns gestritten haben?', o: ['Erst etwas Zeit für mich', 'Sofort reden', 'Eine Umarmung', 'Eine ehrliche Entschuldigung'], i: 'Wie wollt ihr beim nächsten Mal miteinander umgehen?', v: 'linde' },
  { d: T, q: 'Worin sind wir als Paar richtig stark?', v: 'zwei' },
  { d: T, q: 'Was möchtest du mehr von mir hören?' },
  { d: T, q: 'Wobei wünschst du dir mehr Unterstützung von mir?', i: 'Was wäre ein konkreter Schritt für die nächste Woche?', v: 'last' },
  { d: T, q: 'Wofür bist du in unserer Ehe gerade am dankbarsten?', v: 'dankbar' },
  { d: T, q: 'Was fällt dir leichter, seit wir verheiratet sind?', i: 'Wie hat Gott euch durch den anderen verändert?', v: 'allein' },
])

const erinnerungen = make('erinnerungen', [
  { d: L, q: 'Was ist dir an mir beim ersten Treffen zuerst aufgefallen?' },
  { d: L, q: 'Wo hatten wir unser erstes Date?' },
  { d: L, q: 'Was war dein schönster Moment an unserem Hochzeitstag?', i: 'Schaut euch heute Abend ein paar Hochzeitsfotos an.' },
  { d: L, q: 'Welcher gemeinsame Urlaub war dein liebster?' },
  { d: L, q: 'Welches Lied erinnert dich am meisten an uns?' },
  { d: L, q: 'Was war unser lustigstes Missgeschick zusammen?' },
  { d: L, q: 'Was hat dich bei unserem Kennenlernen am meisten beeindruckt?', o: ['Dein Humor', 'Dein Glaube', 'Wie du mit anderen umgehst', 'Dein Aussehen'] },
  { d: L, q: 'Was war an unserem Hochzeitstag für dich am aufregendsten?', o: ['Das Jawort', 'Der Einzug', 'Die Predigt', 'Das Fest danach'] },
  { d: L, q: 'Welches Geschenk von mir hat dich am meisten gefreut?' },
  { d: L, q: 'Was ist deine liebste Kindheitserinnerung?' },
  { d: L, q: 'Welches Essen erinnert dich an deine Kindheit?' },
  { d: L, q: 'Wann wusstest du, dass ich „die Richtige“ bzw. „der Richtige“ bin?', i: 'Erzählt euch, wie ihr diesen Moment erlebt habt.' },
  { d: L, q: 'Wie habt ihr in deiner Familie früher Weihnachten gefeiert?', o: ['Ganz traditionell mit Gottesdienst', 'Groß mit vielen Verwandten', 'Ruhig im kleinen Kreis', 'Jedes Jahr anders'] },
  { d: T, q: 'Welcher Moment in unserer Ehe hat uns am meisten zusammengeschweißt?', v: 'schnur' },
  { d: T, q: 'Wann hast du Gottes Führung in unserer Beziehung besonders gespürt?', v: 'befiehl' },
  { d: T, q: 'Welche Erfahrung aus deiner Kindheit prägt dich bis heute?' },
  { d: T, q: 'Was hast du von deinen Eltern über die Ehe gelernt?', i: 'Was davon wollt ihr übernehmen – und was anders machen?' },
  { d: T, q: 'Welche schwere Zeit haben wir gemeinsam gut gemeistert?', i: 'Was hat euch damals geholfen?', v: 'wasser' },
  { d: T, q: 'Wann warst du so richtig stolz auf mich?' },
  { d: T, q: 'Welche Begegnung hat dein Leben in eine neue Richtung gelenkt?' },
])

const zukunft = make('zukunft', [
  { d: L, q: 'Wohin möchtest du unbedingt einmal mit mir reisen?' },
  { d: L, q: 'Wie sieht für dich ein perfekter Urlaub aus?', o: ['Strand und Meer', 'Berge und Wandern', 'Städte entdecken', 'Zu Hause bleiben und genießen'] },
  { d: L, q: 'Welches Hobby würdest du gern noch anfangen?' },
  { d: L, q: 'Wo möchtest du am liebsten alt werden?', o: ['Auf dem Land', 'In einer Stadt', 'Am Meer', 'Genau hier'] },
  { d: L, q: 'Was möchtest du in diesem Jahr unbedingt noch erleben?' },
  { d: L, q: 'Welches Projekt möchtest du als Nächstes gemeinsam angehen?', o: ['Etwas im Haus oder Garten', 'Eine größere Reise', 'Einen Dienst in der Gemeinde', 'Ein gemeinsames Hobby'] },
  { d: L, q: 'Was würdest du mit einem geschenkten freien Tag machen?' },
  { d: L, q: 'Wie möchtest du unseren nächsten Hochzeitstag feiern?' },
  { d: L, q: 'Welche Fähigkeit würdest du gern lernen?', o: ['Ein Instrument', 'Eine Sprache', 'Etwas Handwerkliches', 'Besser kochen'] },
  { d: L, q: 'Was soll man über uns als Paar in 30 Jahren sagen?' },
  { d: L, q: 'Wenn wir ein Jahr lang im Ausland leben könnten – wo?' },
  { d: L, q: 'Was möchtest du einmal mit Enkeln oder jungen Menschen teilen?', o: ['Unsere Glaubensgeschichte', 'Lustige Familiengeschichten', 'Praktische Lebensweisheit', 'Ein besonderes Hobby'] },
  { d: T, q: 'Wofür möchtest du dein Leben einsetzen?', v: 'gabe' },
  { d: T, q: 'Was wünschst du dir für unsere Ehe in den nächsten fünf Jahren?', i: 'Betet gemeinsam für diesen Wunsch.', v: 'gedanken' },
  { d: T, q: 'Was macht dir mit Blick auf die Zukunft manchmal Sorgen?', i: 'Gebt einander diese Sorgen ab – und dann Gott.', v: 'morgen' },
  { d: T, q: 'Welchen Traum hast du bisher noch kaum jemandem erzählt?' },
  { d: T, q: 'Was möchtest du einmal weitergeben, wenn du auf dein Leben zurückblickst?' },
  { d: T, q: 'Welche Gewohnheit möchtest du in Zukunft ändern?', o: ['Weniger Zeit am Handy', 'Mehr Bewegung', 'Mehr Zeit für Stille mit Gott', 'Mehr Zeit für Freunde'] },
  { d: T, q: 'Wie möchtest du, dass unser Zuhause für andere ist?', o: ['Ein offenes Haus für Gäste', 'Ein Ort der Ruhe', 'Ein Ort, wo Glaube gelebt wird', 'Ein fröhlicher, lebendiger Ort'], v: 'aufnehmen' },
  { d: T, q: 'Wo wünschst du dir, dass Gott dich in den nächsten Jahren gebraucht?' },
])

const gemeinde = make('gemeinde', [
  { d: L, q: 'Was magst du an unserer Gemeinde am meisten?' },
  { d: L, q: 'Welcher Teil des Gottesdienstes ist dir am wichtigsten?', o: ['Die Predigt', 'Der Lobpreis', 'Das Abendmahl', 'Die Gemeinschaft danach'] },
  { d: L, q: 'Wo arbeitest du in der Gemeinde am liebsten mit?' },
  { d: L, q: 'Welche Gabe hast du deiner Meinung nach?', o: ['Organisieren', 'Zuhören und Ermutigen', 'Lehren und Erklären', 'Praktisch anpacken'], i: 'Seht ihr das beim anderen genauso?', v: 'gabe' },
  { d: L, q: 'Welche Predigt ist dir in letzter Zeit besonders hängen geblieben?' },
  { d: L, q: 'Wo sitzt du im Gottesdienst am liebsten?', o: ['Ganz vorne', 'In der Mitte', 'Ganz hinten', 'Egal, Hauptsache neben dir'] },
  { d: L, q: 'Welche Freizeit oder Konferenz war deine schönste?' },
  { d: L, q: 'Welchen Gemeindebrauch würdest du gern neu einführen?' },
  { d: L, q: 'Wen aus der Gemeinde würdest du gern besser kennenlernen?', i: 'Ladet diese Person doch einmal ein.' },
  { d: L, q: 'Was bringst du am liebsten zum Gemeindefest mit?' },
  { d: L, q: 'Wie verbringst du den Sonntag nach dem Gottesdienst am liebsten?', o: ['Mittagessen mit Gästen', 'Ausruhen', 'Spaziergang', 'Familie besuchen'] },
  { d: L, q: 'Welches Lied soll unbedingt bei unserer Goldenen Hochzeit gesungen werden?' },
  { d: L, q: 'Was ist dein liebster Hauskreis- oder Kleingruppenmoment?' },
  { d: T, q: 'Wem möchtest du gern von Jesus erzählen?', i: 'Betet gemeinsam für diese Person.' },
  { d: T, q: 'Wo möchtest du anderen mehr dienen?', v: 'gabe' },
  { d: T, q: 'Was hat dir in der Gemeinde schon einmal sehr gutgetan?', v: 'freund' },
  { d: T, q: 'Welcher ältere Christ ist für dich ein Vorbild?' },
  { d: T, q: 'Was fällt dir in der Gemeinde manchmal schwer?', i: 'Wie könnt ihr einander dabei ermutigen?', v: 'aufnehmen' },
  { d: T, q: 'Wie könnten wir als Paar anderen Paaren eine Hilfe sein?', o: ['Gastfreundschaft', 'Ehrlich von unseren Erfahrungen erzählen', 'Praktische Hilfe im Alltag', 'Füreinander beten'] },
  { d: T, q: 'Was möchtest du, dass Menschen über unseren Glauben sagen?' },
])

const lustig = make('lustig', [
  { d: L, q: 'Welches Tier aus der Bibel wärst du am liebsten?', o: ['Bileams sprechende Eselin', 'Ein Rabe, der Elia versorgt', 'Der Löwe, der Daniel nichts tut', 'Die Taube mit dem Ölblatt'] },
  { d: L, q: 'Welches Essen könntest du jeden Tag essen?' },
  { d: L, q: 'Was ist dein peinlichster Moment im Gottesdienst?' },
  { d: L, q: 'Welche Superkraft hättest du gern?', o: ['Fliegen', 'Unsichtbar sein', 'Alle Sprachen sprechen', 'Nie müde werden'] },
  { d: L, q: 'Wie würde dein Name als Lobpreisband lauten?' },
  { d: L, q: 'Was ist deine seltsamste Angewohnheit?' },
  { d: L, q: 'Welchen Job aus biblischer Zeit hättest du gern gehabt?', o: ['Fischer am See Genezareth', 'Hirte', 'Zeltmacher wie Paulus', 'Mundschenk am Königshof'] },
  { d: L, q: 'Was würdest du auf eine einsame Insel mitnehmen (außer Bibel und mir)?' },
  { d: L, q: 'Welcher Film oder welche Serie bringt dich immer zum Lachen?' },
  { d: L, q: 'Was nervt dich mehr?', o: ['Krümel im Bett', 'Offene Schranktüren', 'Zu spät kommen', 'Leere Verpackungen im Kühlschrank'] },
  { d: L, q: 'Was würdest du auf der Arche am meisten vermissen?', o: ['Frische Luft', 'Ruhe', 'Fleisch auf dem Teller', 'Privatsphäre'] },
  { d: L, q: 'Welche Süßigkeit kannst du nie widerstehen?' },
  { d: L, q: 'Welches Kinderlied aus dem Kindergottesdienst kannst du noch auswendig?', i: 'Singt es zusammen – mit Bewegungen!' },
  { d: L, q: 'Wie lange würdest du ohne Kaffee bzw. dein Lieblingsgetränk durchhalten?', o: ['Keinen Tag', 'Eine Woche', 'Einen Monat', 'Ewig, brauche ich nicht'] },
  { d: L, q: 'Was ist das Mutigste, was du je getan hast?' },
  { d: L, q: 'Wenn wir ein Gemeinde-Kochbuch schreiben: welches Rezept steuerst du bei?' },
  { d: L, q: 'Wie würdest du bei der Speisung der Fünftausend helfen?', o: ['Brot verteilen', 'Körbe einsammeln', 'Die Leute in Gruppen setzen', 'Fische zählen'] },
  { d: L, q: 'Was ist dein Lieblingswort?' },
  { d: L, q: 'Welches Emoji benutzt du am häufigsten?', o: ['😂', '❤️', '🙏', '👍'] },
  { d: L, q: 'Worauf freust du dich heute noch?', v: 'tag' },
])

export const HERZ_CARDS: HerzCard[] = [...glaube, ...bibel, ...ehe, ...erinnerungen, ...zukunft, ...gemeinde, ...lustig]
export const HERZ_BY_ID = new Map(HERZ_CARDS.map((c) => [c.id, c]))
