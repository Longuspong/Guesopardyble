import { make } from './make'

export const personenAT = make('personen-at', [
  { l: 1, q: 'Wer baute im Auftrag Gottes die Arche?', a: 'Noah', w: ['Abraham', 'Mose', 'Jakob'], r: '1. Mose 6,13–14' },
  { l: 1, q: 'Wer war der erste Mensch?', a: 'Adam', w: ['Noah', 'Abel', 'Set'], r: '1. Mose 2,7; 1. Korinther 15,45' },
  { l: 1, q: 'Wer besiegte den Riesen Goliat?', a: 'David', w: ['Saul', 'Jonatan', 'Simson'], r: '1. Samuel 17,49–50' },
  { l: 1, q: 'Wer wurde als Baby in einem Kästchen aus Schilfrohr am Nil gefunden?', a: 'Mose', w: ['Josef', 'Samuel', 'Aaron'], r: '2. Mose 2,3–10' },
  { l: 1, q: 'Wie hieß die Frau Abrahams?', a: 'Sara', w: ['Rebekka', 'Rahel', 'Lea'], r: '1. Mose 11,29; 17,15', n: 'Zuerst hieß sie Sarai, Gott gab ihr den Namen Sara.' },

  { l: 2, q: 'Wie hieß der Zwillingsbruder Jakobs?', a: 'Esau', w: ['Ismael', 'Laban', 'Ruben'], r: '1. Mose 25,24–26' },
  { l: 2, q: 'Wie hieß die Schwiegermutter von Rut?', a: 'Noomi', w: ['Orpa', 'Hanna', 'Mirjam'], r: 'Rut 1,2–4', kw: 'Noomi|Naemi', n: 'Luther 1912 schreibt „Naemi“.' },
  { l: 2, q: 'Wer war der Bruder von Mose, der für ihn zum Volk reden sollte?', a: 'Aaron', w: ['Josua', 'Kaleb', 'Levi'], r: '2. Mose 4,14–16' },
  { l: 2, q: 'Welcher Richter hatte große Kraft, solange sein Haar nicht geschoren wurde?', a: 'Simson', w: ['Gideon', 'Jeftah', 'Ehud'], r: 'Richter 16,17', kw: 'Schermesser' },
  { l: 2, q: 'Wer wurde von seinen Brüdern als Sklave verkauft und kam so nach Ägypten?', a: 'Josef', w: ['Benjamin', 'Juda', 'Ruben'], r: '1. Mose 37,28', kw: 'Joseph' },

  { l: 3, q: 'Wen sah Abraham als seinen Erben an, bevor Gott ihm einen Sohn verhieß?', a: 'Elieser von Damaskus', w: ['Lot', 'Nahor', 'Laban'], r: '1. Mose 15,2–4', kw: 'Elieser|Damaskus' },
  { l: 3, q: 'Wie hieß die Mutter des Propheten Samuel?', a: 'Hanna', w: ['Peninna', 'Elisabeth', 'Debora'], r: '1. Samuel 1,20' },
  { l: 3, q: 'Welche Frau war Prophetin und Richterin in Israel?', a: 'Debora', w: ['Jael', 'Mirjam', 'Rahab'], r: 'Richter 4,4' },
  { l: 3, q: 'Welche seiner Frauen liebte Jakob mehr?', a: 'Rahel', w: ['Lea', 'Bilha', 'Silpa'], r: '1. Mose 29,30' },
  { l: 3, q: 'Wer war der Vater Methusalems?', a: 'Henoch', w: ['Lamech', 'Jered', 'Set'], r: '1. Mose 5,21' },

  { l: 4, q: 'Wie hieß die Frau des Mose?', a: 'Zippora', w: ['Mirjam', 'Jochebed', 'Zilla'], r: '2. Mose 2,21', kw: 'Zip' },
  { l: 4, q: 'Wie hieß der Neffe Abrahams, der in Sodom wohnte?', a: 'Lot', w: ['Laban', 'Nahor', 'Haran'], r: '1. Mose 14,12' },
  { l: 4, q: 'Wie hieß der Schwiegervater des Mose, Priester in Midian?', a: 'Jitro', w: ['Laban', 'Kaleb', 'Hur'], r: '2. Mose 3,1', kw: 'Jethro', n: 'In 2. Mose 2,18 wird er auch Reguel genannt.' },
  { l: 4, q: 'Wie hießen die beiden Söhne Josefs?', a: 'Manasse und Ephraim', w: ['Ruben und Simeon', 'Perez und Serach', 'Er und Onan'], r: '1. Mose 41,51–52', kw: 'Manasse' },
  { l: 4, q: 'Wie hieß die ägyptische Magd Saras, die Ismael gebar?', a: 'Hagar', w: ['Ketura', 'Bilha', 'Silpa'], r: '1. Mose 16,1.15' },

  { l: 5, q: 'Wer war der Vater Abrahams?', a: 'Terach', w: ['Nahor', 'Haran', 'Peleg'], r: '1. Mose 11,26', kw: 'Tharah|Tarah' },
  { l: 5, q: 'Welche Frau tötete den Heerführer Sisera mit einem Zeltpflock?', a: 'Jael', w: ['Debora', 'Delila', 'Abigajil'], r: 'Richter 4,21' },
  { l: 5, q: 'Wie hieß der reiche, aber grobe Mann, dessen Frau Abigajil war?', a: 'Nabal', w: ['Uria', 'Boas', 'Elkana'], r: '1. Samuel 25,3' },
  { l: 5, q: 'Wer war der Großvater Davids?', a: 'Obed', w: ['Boas', 'Isai', 'Salmon'], r: 'Rut 4,17', n: 'Obed war der Sohn von Boas und Rut und der Vater Isais.' },
  { l: 5, q: 'Wie hießen die beiden Söhne des Priesters Eli?', a: 'Hofni und Pinhas', w: ['Nadab und Abihu', 'Joel und Abija', 'Machlon und Kiljon'], r: '1. Samuel 2,34', kw: 'Hophni|Hofni' },
])

export const personenNT = make('personen-nt', [
  { l: 1, q: 'Wer taufte Jesus im Jordan?', a: 'Johannes der Täufer', w: ['Petrus', 'Andreas', 'Jakobus'], r: 'Matthäus 3,13', kw: 'Johannes' },
  { l: 1, q: 'Wie hieß die Mutter Jesu?', a: 'Maria', w: ['Elisabeth', 'Marta', 'Anna'], r: 'Matthäus 1,18' },
  { l: 1, q: 'Welcher Jünger verriet Jesus?', a: 'Judas Iskariot', w: ['Thomas', 'Petrus', 'Matthäus'], r: 'Matthäus 26,14–16', kw: 'Judas' },
  { l: 1, q: 'Welcher Jünger verleugnete Jesus dreimal?', a: 'Petrus', w: ['Johannes', 'Judas', 'Thomas'], r: 'Matthäus 26,69–75' },
  { l: 1, q: 'Welcher Zöllner stieg auf einen Maulbeerfeigenbaum, um Jesus zu sehen?', a: 'Zachäus', w: ['Matthäus', 'Nikodemus', 'Bartimäus'], r: 'Lukas 19,2–4' },

  { l: 2, q: 'Welcher Jünger wollte erst glauben, wenn er die Nägelmale Jesu sieht?', a: 'Thomas', w: ['Philippus', 'Bartholomäus', 'Andreas'], r: 'Johannes 20,24–25' },
  { l: 2, q: 'Wer kam bei Nacht zu Jesus und hörte von der neuen Geburt?', a: 'Nikodemus', w: ['Josef von Arimathäa', 'Lazarus', 'Gamaliel'], r: 'Johannes 3,1–3' },
  { l: 2, q: 'Unter welchem römischen Statthalter wurde Jesus gekreuzigt?', a: 'Pontius Pilatus', w: ['Herodes', 'Felix', 'Festus'], r: 'Matthäus 27,2', kw: 'Pilatus' },
  { l: 2, q: 'Wie hieß der Bruder von Simon Petrus?', a: 'Andreas', w: ['Jakobus', 'Johannes', 'Philippus'], r: 'Johannes 1,40' },
  { l: 2, q: 'Wie hießen die Schwestern des Lazarus?', a: 'Maria und Marta', w: ['Maria und Elisabeth', 'Marta und Salome', 'Johanna und Susanna'], r: 'Johannes 11,1', kw: 'Mart' },

  { l: 3, q: 'Wer wurde gezwungen, das Kreuz Jesu zu tragen?', a: 'Simon von Kyrene', w: ['Josef von Arimathäa', 'Barabbas', 'Simon Petrus'], r: 'Markus 15,21', kw: 'Kyrene' },
  { l: 3, q: 'Wie hieß der Vater von Johannes dem Täufer?', a: 'Zacharias', w: ['Josef', 'Simeon', 'Zebedäus'], r: 'Lukas 1,13' },
  { l: 3, q: 'Welcher Gefangene wurde anstelle von Jesus freigelassen?', a: 'Barabbas', w: ['Barnabas', 'Bartimäus', 'Malchus'], r: 'Matthäus 27,26' },
  { l: 3, q: 'Wie hieß der Hohepriester, zu dem Jesus nach der Gefangennahme gebracht wurde (Matthäus)?', a: 'Kaiphas', w: ['Gamaliel', 'Ananias', 'Zacharias'], r: 'Matthäus 26,57' },
  { l: 3, q: 'Welcher Jünger war vorher Zöllner?', a: 'Matthäus', w: ['Thomas', 'Simon', 'Jakobus'], r: 'Matthäus 9,9; 10,3' },

  { l: 4, q: 'Wer bat Pilatus um den Leib Jesu und legte ihn in sein eigenes Grab?', a: 'Josef von Arimathäa', w: ['Nikodemus', 'Lazarus', 'Johannes'], r: 'Matthäus 27,57–60', kw: 'Arimathi' },
  { l: 4, q: 'Wie hieß der blinde Bettler bei Jericho, den Jesus heilte (Markus)?', a: 'Bartimäus', w: ['Zachäus', 'Malchus', 'Lazarus'], r: 'Markus 10,46' },
  { l: 4, q: 'Wem schlug Petrus bei der Gefangennahme Jesu ein Ohr ab?', a: 'Malchus', w: ['Kaiphas', 'Barabbas', 'Hannas'], r: 'Johannes 18,10' },
  { l: 4, q: 'Welche betagte Prophetin sah das Jesuskind im Tempel?', a: 'Hanna', w: ['Elisabeth', 'Lydia', 'Priszilla'], r: 'Lukas 2,36–38' },
  { l: 4, q: 'Wer wurde durch das Los als Nachfolger für Judas bestimmt?', a: 'Matthias', w: ['Barsabbas', 'Barnabas', 'Stephanus'], r: 'Apostelgeschichte 1,23–26', n: 'Joseph Barsabbas war der zweite Kandidat.' },

  { l: 5, q: 'Wie hieß die Frau, um derentwillen Herodes Johannes den Täufer gefangen nahm?', a: 'Herodias', w: ['Salome', 'Drusilla', 'Bernike'], r: 'Markus 6,17' },
  { l: 5, q: 'Wie hieß der Mann von Priszilla?', a: 'Aquila', w: ['Apollos', 'Silas', 'Titus'], r: 'Apostelgeschichte 18,2' },
  { l: 5, q: 'Wie hieß die Mutter des Timotheus?', a: 'Eunike', w: ['Lois', 'Lydia', 'Phöbe'], r: '2. Timotheus 1,5', n: 'Lois war seine Großmutter.' },
  { l: 5, q: 'Zu wessen Füßen wurde Paulus im Gesetz unterrichtet?', a: 'Gamaliel', w: ['Nikodemus', 'Hillel', 'Kaiphas'], r: 'Apostelgeschichte 22,3' },
  { l: 5, q: 'Welcher Jünger wird auch „Zwilling“ (Didymus) genannt?', a: 'Thomas', w: ['Judas Thaddäus', 'Bartholomäus', 'Nathanael'], r: 'Johannes 11,16' },
])

export const orte = make('orte', [
  { l: 1, q: 'In welcher Stadt wurde Jesus geboren?', a: 'Bethlehem', w: ['Nazareth', 'Jerusalem', 'Kapernaum'], r: 'Matthäus 2,1' },
  { l: 1, q: 'In welchem Fluss wurde Jesus getauft?', a: 'Jordan', w: ['Nil', 'Euphrat', 'Tigris'], r: 'Matthäus 3,13' },
  { l: 1, q: 'Wie hieß der Garten, in den Gott Adam setzte?', a: 'Eden', w: ['Gethsemane', 'Gilead', 'Saron'], r: '1. Mose 2,8' },
  { l: 1, q: 'Aus welchem Land führte Gott Israel aus der Sklaverei?', a: 'Ägypten', w: ['Babylon', 'Assyrien', 'Persien'], r: '2. Mose 20,2', kw: 'Ägypt' },
  { l: 1, q: 'Durch welches Meer führte Gott Israel trockenen Fußes?', a: 'Das Schilfmeer (Rote Meer)', w: ['Das Tote Meer', 'Das Mittelmeer', 'Den See Genezareth'], r: '2. Mose 15,4', kw: 'Schilfmeer' },

  { l: 2, q: 'Auf welchem Berg gab Gott Mose die Gesetzestafeln?', a: 'Sinai', w: ['Karmel', 'Ararat', 'Ölberg'], r: '2. Mose 31,18' },
  { l: 2, q: 'Auf welchem Gebirge setzte die Arche auf?', a: 'Ararat', w: ['Sinai', 'Horeb', 'Nebo'], r: '1. Mose 8,4' },
  { l: 2, q: 'In welcher Stadt wuchs Jesus auf?', a: 'Nazareth', w: ['Bethlehem', 'Kapernaum', 'Bethanien'], r: 'Matthäus 2,23; Lukas 2,39' },
  { l: 2, q: 'Die Mauern welcher Stadt fielen, nachdem Israel sie sieben Tage umzogen hatte?', a: 'Jericho', w: ['Ai', 'Jerusalem', 'Hebron'], r: 'Josua 6,20', kw: 'Mauer' },
  { l: 2, q: 'In welcher Stadt sollte Jona predigen?', a: 'Ninive', w: ['Babylon', 'Tarsis', 'Joppe'], r: 'Jona 1,2' },

  { l: 3, q: 'Auf welchem Berg trat Elia gegen die Propheten Baals an?', a: 'Karmel', w: ['Sinai', 'Tabor', 'Zion'], r: '1. Könige 18,19–20' },
  { l: 3, q: 'Wo verwandelte Jesus Wasser in Wein?', a: 'Kana in Galiläa', w: ['Kapernaum', 'Nain', 'Bethanien'], r: 'Johannes 2,1–11', kw: 'Kana' },
  { l: 3, q: 'In welchem Dorf wohnten Lazarus, Maria und Marta?', a: 'Bethanien', w: ['Bethlehem', 'Emmaus', 'Bethsaida'], r: 'Johannes 11,1' },
  { l: 3, q: 'Wohin wollte Jona vor Gott fliehen?', a: 'Tarsis', w: ['Babylon', 'Damaskus', 'Ägypten'], r: 'Jona 1,3' },
  { l: 3, q: 'Auf dem Weg in welche Stadt begegnete Saulus dem auferstandenen Jesus?', a: 'Damaskus', w: ['Jerusalem', 'Antiochia', 'Tarsus'], r: 'Apostelgeschichte 9,3' },

  { l: 4, q: 'Aus welcher Stadt zog Abram mit seinem Vater Terach aus?', a: 'Ur in Chaldäa', w: ['Ninive', 'Babel', 'Damaskus'], r: '1. Mose 11,31', kw: 'Ur$' },
  { l: 4, q: 'Auf welcher Insel war Johannes, als er die Offenbarung empfing?', a: 'Patmos', w: ['Zypern', 'Kreta', 'Malta'], r: 'Offenbarung 1,9' },
  { l: 4, q: 'Von welchem Berg aus zeigte Gott Mose das verheißene Land?', a: 'Nebo', w: ['Sinai', 'Karmel', 'Ararat'], r: '5. Mose 34,1' },
  { l: 4, q: 'In welches Dorf gingen die zwei Jünger, denen der Auferstandene unterwegs begegnete?', a: 'Emmaus', w: ['Bethanien', 'Nain', 'Kana'], r: 'Lukas 24,13' },
  { l: 4, q: 'Auf welcher Insel landete Paulus nach dem Schiffbruch?', a: 'Malta (Melite)', w: ['Zypern', 'Kreta', 'Patmos'], r: 'Apostelgeschichte 28,1', kw: 'Melite' },

  { l: 5, q: 'Wo wurden die Jünger zum ersten Mal „Christen“ genannt?', a: 'Antiochia', w: ['Jerusalem', 'Rom', 'Ephesus'], r: 'Apostelgeschichte 11,26', kw: 'Antioch' },
  { l: 5, q: 'Auf welchem Berg starb Aaron?', a: 'Hor', w: ['Nebo', 'Sinai', 'Horeb'], r: '4. Mose 20,28', kw: 'Hor$' },
  { l: 5, q: 'Wie hieß der Teich mit fünf Hallen, an dem Jesus einen seit 38 Jahren Kranken heilte?', a: 'Betesda', w: ['Siloah', 'Gihon', 'Bethsaida'], r: 'Johannes 5,2', kw: 'Bethesda' },
  { l: 5, q: 'Aus welcher Stadt stammte die Purpurhändlerin Lydia?', a: 'Thyatira', w: ['Philippi', 'Korinth', 'Ephesus'], r: 'Apostelgeschichte 16,14', kw: 'Thyat' },
  { l: 5, q: 'Welchen Ort nannte Jakob nach seinem Traum von der Himmelsleiter „Haus Gottes“?', a: 'Bethel', w: ['Beerscheba', 'Hebron', 'Sichem'], r: '1. Mose 28,19' },
])

export const zahlen = make('zahlen', [
  { l: 1, q: 'Wie viele Tage und Nächte regnete es bei der Sintflut?', a: '40', w: ['7', '12', '100'], r: '1. Mose 7,12', kw: 'vierzig' },
  { l: 1, q: 'Wie viele Apostel berief Jesus?', a: '12', w: ['7', '10', '24'], r: 'Matthäus 10,1–2', kw: 'zwölf' },
  { l: 1, q: 'Wie viele Gebote schrieb Gott auf die steinernen Tafeln?', a: '10', w: ['7', '12', '40'], r: '5. Mose 4,13', kw: 'zehn' },
  { l: 1, q: 'An welchem Tag ruhte Gott nach der Schöpfung?', a: 'Am siebten Tag', w: ['Am sechsten Tag', 'Am ersten Tag', 'Am achten Tag'], r: '1. Mose 2,2', kw: 'sieben' },
  { l: 1, q: 'Wie lange war Jona im Bauch des großen Fisches?', a: 'Drei Tage und drei Nächte', w: ['Einen Tag', 'Sieben Tage', 'Vierzig Tage'], r: 'Jona 2,1', kw: 'drei Tage' },

  { l: 2, q: 'Wie viele Söhne hatte Jakob?', a: '12', w: ['10', '7', '13'], r: '1. Mose 35,22', kw: 'zwölf' },
  { l: 2, q: 'Wie viele Brote hatte der Junge bei der Speisung der Fünftausend?', a: '5', w: ['7', '2', '12'], r: 'Johannes 6,9', kw: 'fünf' },
  { l: 2, q: 'Wie oft soll man nach Jesu Antwort an Petrus vergeben?', a: 'Siebzigmal siebenmal', w: ['Siebenmal', 'Dreimal', 'Zwölfmal'], r: 'Matthäus 18,22', kw: 'siebzigmal' },
  { l: 2, q: 'Wie viele Jahre zog Israel durch die Wüste?', a: '40', w: ['7', '12', '70'], r: '4. Mose 14,33–34', kw: 'vierzig' },
  { l: 2, q: 'Wie viele Silberlinge erhielt Judas für den Verrat?', a: '30', w: ['10', '20', '40'], r: 'Matthäus 26,15', kw: 'dreißig' },

  { l: 3, q: 'Wie alt wurde Methusalem?', a: '969 Jahre', w: ['930 Jahre', '950 Jahre', '777 Jahre'], r: '1. Mose 5,27', kw: 'neunundsechzig' },
  { l: 3, q: 'Wie viele Menschen wurden in der Arche gerettet?', a: '8', w: ['2', '12', '7'], r: '1. Petrus 3,20', kw: 'acht' },
  { l: 3, q: 'Wie viele Körbe voll Reste blieben bei der Speisung der Fünftausend übrig?', a: '12', w: ['7', '5', '3'], r: 'Johannes 6,13', kw: 'zwölf' },
  { l: 3, q: 'Wie viele Tage fastete Jesus in der Wüste?', a: '40', w: ['7', '3', '30'], r: 'Matthäus 4,2', kw: 'vierzig' },
  { l: 3, q: 'Wie viele Aussätzige heilte Jesus, von denen nur einer zurückkam, um zu danken?', a: '10', w: ['12', '7', '3'], r: 'Lukas 17,12–17', kw: 'zehn' },

  { l: 4, q: 'Wie alt war Abraham, als Isaak geboren wurde?', a: '100 Jahre', w: ['75 Jahre', '90 Jahre', '120 Jahre'], r: '1. Mose 21,5', kw: 'hundert' },
  { l: 4, q: 'Wie viele Jahre diente Jakob bei Laban für dessen zwei Töchter?', a: '14', w: ['7', '20', '21'], r: '1. Mose 31,41', kw: 'vierzehn' },
  { l: 4, q: 'Wie viele Menschen kamen an Pfingsten nach der Predigt des Petrus hinzu?', a: 'Etwa 3000', w: ['Etwa 5000', 'Etwa 120', 'Etwa 500'], r: 'Apostelgeschichte 2,41', kw: 'dreitausend' },
  { l: 4, q: 'Wie viele steinerne Wasserkrüge standen bei der Hochzeit zu Kana?', a: '6', w: ['3', '7', '12'], r: 'Johannes 2,6', kw: 'sechs' },
  { l: 4, q: 'Mit wie vielen Männern besiegte Gideon die Midianiter?', a: '300', w: ['3000', '10.000', '12'], r: 'Richter 7,7', kw: 'dreihundert' },

  { l: 5, q: 'Wie viele Jahre regierte David als König über Israel?', a: '40', w: ['33', '7', '50'], r: '1. Könige 2,11', kw: 'vierzig', n: '7 Jahre in Hebron und 33 Jahre in Jerusalem.' },
  { l: 5, q: 'Wie viele große Fische fingen die Jünger beim Fischzug nach der Auferstehung?', a: '153', w: ['144', '120', '200'], r: 'Johannes 21,11', kw: 'dreiundfünfzig' },
  { l: 5, q: 'Wie viele Jahre war der Kranke am Teich Betesda schon krank?', a: '38', w: ['12', '18', '40'], r: 'Johannes 5,5', kw: 'achtunddreißig' },
  { l: 5, q: 'Wie viele Jahre sollte Juda nach Jeremias Ankündigung dem König von Babel dienen?', a: '70', w: ['40', '50', '100'], r: 'Jeremia 25,11', kw: 'siebzig' },
  { l: 5, q: 'Wie alt war Mose, als er starb?', a: '120 Jahre', w: ['100 Jahre', '80 Jahre', '175 Jahre'], r: '5. Mose 34,7', kw: 'hundertundzwanzig|hundertzwanzig' },
])
