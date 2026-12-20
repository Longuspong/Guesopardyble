import { make } from './make'

export const propheten = make('propheten', [
  { l: 1, q: 'Welcher Prophet wurde von einem großen Fisch verschlungen?', a: 'Jona', w: ['Elia', 'Jeremia', 'Daniel'], r: 'Jona 2,1', kw: 'Jona' },
  { l: 1, q: 'Welcher Prophet wurde in die Löwengrube geworfen?', a: 'Daniel', w: ['Jona', 'Elia', 'Jesaja'], r: 'Daniel 6,17' },
  { l: 1, q: 'Welcher Prophet salbte den jungen David zum König?', a: 'Samuel', w: ['Nathan', 'Elia', 'Gad'], r: '1. Samuel 16,13' },
  { l: 1, q: 'Welchen Propheten versorgten Raben mit Brot und Fleisch?', a: 'Elia', w: ['Elisa', 'Jona', 'Amos'], r: '1. Könige 17,2–6', kw: 'Raben' },
  { l: 1, q: 'Wer wurde der Nachfolger des Propheten Elia?', a: 'Elisa', w: ['Jona', 'Amos', 'Obadja'], r: '1. Könige 19,16' },

  { l: 2, q: 'Welcher Prophet sagte zu David nach dessen Sünde mit Batseba: „Du bist der Mann!“?', a: 'Nathan', w: ['Samuel', 'Gad', 'Elia'], r: '2. Samuel 12,7' },
  { l: 2, q: 'Welcher Prophet sah in einer Vision ein Tal voller Totengebeine?', a: 'Hesekiel', w: ['Jeremia', 'Daniel', 'Jesaja'], r: 'Hesekiel 37,1', kw: 'Gebein|Totengebein' },
  { l: 2, q: 'Welcher Prophet schrieb: „Siehe, eine Jungfrau ist schwanger und wird einen Sohn gebären“?', a: 'Jesaja', w: ['Micha', 'Jeremia', 'Maleachi'], r: 'Jesaja 7,14', kw: 'Jungfrau' },
  { l: 2, q: 'Welcher Prophet kündigte Bethlehem als Herkunftsort des Herrschers über Israel an?', a: 'Micha', w: ['Jesaja', 'Sacharja', 'Hosea'], r: 'Micha 5,1; Matthäus 2,6', kw: 'Bethlehem' },
  { l: 2, q: 'Welcher Prophet sollte eine Frau namens Gomer heiraten?', a: 'Hosea', w: ['Amos', 'Joel', 'Micha'], r: 'Hosea 1,2–3', kw: 'Gomer' },

  { l: 3, q: 'Welcher Prophet wurde in eine Grube voll Schlamm hinabgelassen?', a: 'Jeremia', w: ['Daniel', 'Jona', 'Amos'], r: 'Jeremia 38,6', kw: 'Grube' },
  { l: 3, q: 'Welcher Prophet war ursprünglich Hirte und Maulbeerfeigenzüchter?', a: 'Amos', w: ['Micha', 'Hosea', 'Habakuk'], r: 'Amos 7,14' },
  { l: 3, q: 'Welcher Prophet wurde von jungen Leuten als „Kahlkopf“ verspottet?', a: 'Elisa', w: ['Elia', 'Samuel', 'Jeremia'], r: '2. Könige 2,23', kw: 'Kahlkopf' },
  { l: 3, q: 'Welcher Prophet sah den Herrn auf einem hohen Thron und Seraphim über ihm?', a: 'Jesaja', w: ['Hesekiel', 'Daniel', 'Jeremia'], r: 'Jesaja 6,1–2', kw: 'Seraph' },
  { l: 3, q: 'Welcher Prophet setzte sich in der Wüste unter einen Wacholder (Ginster) und wünschte sich den Tod?', a: 'Elia', w: ['Elisa', 'Jeremia', 'Amos'], r: '1. Könige 19,4', kw: 'Wacholder|Ginster' },

  { l: 4, q: 'Welcher Prophet kündigte an, dass Gott seinen Geist über alles Fleisch ausgießen wird?', a: 'Joel', w: ['Amos', 'Obadja', 'Habakuk'], r: 'Joel 3,1; Apostelgeschichte 2,16–17', kw: 'ausgießen' },
  { l: 4, q: 'Bei welchem Propheten berührte ein Seraph die Lippen mit einer glühenden Kohle?', a: 'Jesaja', w: ['Jeremia', 'Hesekiel', 'Daniel'], r: 'Jesaja 6,6–7', kw: 'Kohle' },
  { l: 4, q: 'Welcher Prophet des AT sollte eine Buchrolle essen, die süß wie Honig schmeckte?', a: 'Hesekiel', w: ['Daniel', 'Amos', 'Sacharja'], r: 'Hesekiel 3,1–3', kw: 'Honig' },
  { l: 4, q: 'Welche Prophetin war die Schwester von Aaron?', a: 'Mirjam', w: ['Debora', 'Hulda', 'Hanna'], r: '2. Mose 15,20' },
  { l: 4, q: 'Welchen Propheten will Gott laut Maleachi senden, „ehe der große und schreckliche Tag des HERRN kommt“?', a: 'Elia', w: ['Elisa', 'Mose', 'Henoch'], r: 'Maleachi 3,23', kw: 'Elia' },

  { l: 5, q: 'Welcher Prophet ließ König Joasch mit Pfeilen auf die Erde schlagen?', a: 'Elisa', w: ['Elia', 'Jesaja', 'Micha'], r: '2. Könige 13,14–19', kw: 'Elisa' },
  { l: 5, q: 'Welche Prophetin wurde befragt, als unter König Josia das Gesetzbuch gefunden wurde?', a: 'Hulda', w: ['Debora', 'Mirjam', 'Noadja'], r: '2. Könige 22,14' },
  { l: 5, q: 'Welcher Prophet sah in einer Vision eine fliegende Schriftrolle?', a: 'Sacharja', w: ['Hesekiel', 'Daniel', 'Haggai'], r: 'Sacharja 5,1–2', kw: 'fliegen' },
  { l: 5, q: 'Welcher Prophet hatte einen Diener namens Gehasi?', a: 'Elisa', w: ['Elia', 'Samuel', 'Nathan'], r: '2. Könige 4,12', kw: 'Gehasi' },
  { l: 5, q: 'Welcher Prophet schrieb: „Der Gerechte lebt seines Glaubens“?', a: 'Habakuk', w: ['Amos', 'Joel', 'Zefanja'], r: 'Habakuk 2,4', kw: 'Glauben' },
])

export const apg = make('apg', [
  { l: 1, q: 'Wer kam an Pfingsten auf die Jünger?', a: 'Der Heilige Geist', w: ['Ein Engel mit einer Posaune', 'Mose und Elia', 'Der Engel Gabriel'], r: 'Apostelgeschichte 2,4', kw: 'Geist' },
  { l: 1, q: 'Wie hieß Paulus vor seiner Bekehrung?', a: 'Saulus', w: ['Simon', 'Silas', 'Barnabas'], r: 'Apostelgeschichte 13,9', kw: 'Saulus' },
  { l: 1, q: 'Was umleuchtete Saulus plötzlich vor Damaskus?', a: 'Ein Licht vom Himmel', w: ['Ein Feuer aus der Erde', 'Ein Regenbogen', 'Ein Blitz aus einer Wolke'], r: 'Apostelgeschichte 9,3', kw: 'Licht' },
  { l: 1, q: 'Wer rief bei seiner Steinigung: „HERR Jesu, nimm meinen Geist auf!“?', a: 'Stephanus', w: ['Jakobus', 'Philippus', 'Petrus'], r: 'Apostelgeschichte 7,59', kw: 'Stephanus' },
  { l: 1, q: 'Was nahm Jesus bei seiner Himmelfahrt vor den Augen der Jünger auf?', a: 'Eine Wolke', w: ['Ein feuriger Wagen', 'Ein Wirbelwind', 'Eine Schar Engel'], r: 'Apostelgeschichte 1,9', kw: 'Wolke' },

  { l: 2, q: 'Wie lange konnte Saulus nach seiner Begegnung mit Jesus nicht sehen?', a: 'Drei Tage', w: ['Sieben Tage', 'Einen Tag', 'Vierzig Tage'], r: 'Apostelgeschichte 9,9', kw: 'drei Tage' },
  { l: 2, q: 'Wer legte Saulus in Damaskus die Hände auf, sodass er wieder sehen konnte?', a: 'Hananias (Ananias)', w: ['Barnabas', 'Petrus', 'Silas'], r: 'Apostelgeschichte 9,17', kw: 'Ananias' },
  { l: 2, q: 'Wer wurde zusammen mit Saulus vom Heiligen Geist zur ersten Missionsreise ausgesondert?', a: 'Barnabas', w: ['Silas', 'Timotheus', 'Lukas'], r: 'Apostelgeschichte 13,2', kw: 'Barnabas' },
  { l: 2, q: 'In welcher Stadt sangen Paulus und Silas um Mitternacht im Gefängnis?', a: 'Philippi', w: ['Rom', 'Ephesus', 'Korinth'], r: 'Apostelgeschichte 16,12.25', kw: 'Philippi' },
  { l: 2, q: 'Wie hieß der römische Hauptmann in Cäsarea, der Petrus zu sich rufen ließ?', a: 'Kornelius', w: ['Julius', 'Felix', 'Gallio'], r: 'Apostelgeschichte 10,1', kw: 'Kornelius' },

  { l: 3, q: 'Welches Ehepaar log über den Erlös eines verkauften Ackers?', a: 'Hananias und Saphira', w: ['Aquila und Priszilla', 'Zacharias und Elisabeth', 'Josef und Maria'], r: 'Apostelgeschichte 5,1', kw: 'Saphira' },
  { l: 3, q: 'Welchen Propheten las der Kämmerer aus Äthiopien auf seinem Wagen?', a: 'Jesaja', w: ['Jeremia', 'Daniel', 'Micha'], r: 'Apostelgeschichte 8,28', kw: 'Jesaja' },
  { l: 3, q: 'Wer taufte den Kämmerer aus Äthiopien?', a: 'Philippus', w: ['Petrus', 'Paulus', 'Stephanus'], r: 'Apostelgeschichte 8,38', kw: 'Philippus' },
  { l: 3, q: 'Welcher Purpurhändlerin tat der Herr das Herz auf, als Paulus predigte?', a: 'Lydia', w: ['Priszilla', 'Tabita', 'Phöbe'], r: 'Apostelgeschichte 16,14' },
  { l: 3, q: 'Was sah Petrus in Joppe in einer Vision vom Himmel herabkommen?', a: 'Ein großes Tuch mit allerlei Tieren', w: ['Eine goldene Leiter', 'Einen feurigen Wagen', 'Eine Taube mit einem Ölblatt'], r: 'Apostelgeschichte 10,11–12', kw: 'Tuch' },

  { l: 4, q: 'In welcher Stadt hielt Paulus eine Rede auf dem Areopag?', a: 'Athen', w: ['Korinth', 'Rom', 'Ephesus'], r: 'Apostelgeschichte 17,16–22', kw: 'Athen' },
  { l: 4, q: 'Welche Inschrift fand Paulus auf einem Altar in Athen?', a: '„Dem unbekannten Gott“', w: ['„Dem höchsten Gott“', '„Dem Gott Israels“', '„Allen Göttern“'], r: 'Apostelgeschichte 17,23', kw: 'unbekannten' },
  { l: 4, q: 'Welche Göttin feierten die Epheser mit dem Ruf „Groß ist …“?', a: 'Diana (Artemis)', w: ['Venus', 'Juno', 'Athene'], r: 'Apostelgeschichte 19,28', kw: 'Diana|Artemis' },
  { l: 4, q: 'Welcher Zauberer in Samaria wollte die Gabe des Heiligen Geistes mit Geld kaufen?', a: 'Simon', w: ['Elymas', 'Demetrius', 'Skevas'], r: 'Apostelgeschichte 8,9.18–19', kw: 'Simon' },
  { l: 4, q: 'Welcher Silberschmied in Ephesus stiftete einen Aufruhr gegen Paulus?', a: 'Demetrius', w: ['Alexander', 'Gajus', 'Aristarch'], r: 'Apostelgeschichte 19,24' },

  { l: 5, q: 'Wie hieß die Magd, die vor Freude vergaß, Petrus das Tor zu öffnen?', a: 'Rhode', w: ['Lydia', 'Damaris', 'Tabita'], r: 'Apostelgeschichte 12,13' },
  { l: 5, q: 'Welcher Statthalter in Achaja (Korinth) wies die Anklage gegen Paulus ab?', a: 'Gallio', w: ['Felix', 'Festus', 'Sergius Paulus'], r: 'Apostelgeschichte 18,12–16' },
  { l: 5, q: 'Welcher König wurde von einem Engel geschlagen und von Würmern zerfressen?', a: 'Herodes', w: ['Felix', 'Festus', 'Pilatus'], r: 'Apostelgeschichte 12,21–23', kw: 'Würm' },
  { l: 5, q: 'Welcher Statthalter ließ Paulus zwei Jahre gefangen, weil er den Juden eine Gunst erweisen wollte?', a: 'Felix', w: ['Festus', 'Gallio', 'Pilatus'], r: 'Apostelgeschichte 24,27', kw: 'Felix' },
  { l: 5, q: 'Welcher Prophet kündigte in Antiochia eine große Hungersnot an?', a: 'Agabus', w: ['Silas', 'Judas Barsabbas', 'Manaen'], r: 'Apostelgeschichte 11,27–28', kw: 'Agabus' },
])

export const tiere = make('tiere', [
  { l: 1, q: 'Welches Tier verführte Eva, von der verbotenen Frucht zu essen?', a: 'Die Schlange', w: ['Ein Esel', 'Ein Rabe', 'Ein Löwe'], r: '1. Mose 3,1–6', kw: 'Schlange' },
  { l: 1, q: 'Welcher Vogel kam mit einem Ölblatt zu Noah zurück?', a: 'Eine Taube', w: ['Ein Rabe', 'Ein Adler', 'Ein Sperling'], r: '1. Mose 8,11', kw: 'Taube' },
  { l: 1, q: 'Welche zwei Tiere tötete David, als er die Schafe hütete?', a: 'Einen Löwen und einen Bären', w: ['Einen Wolf und einen Bären', 'Einen Löwen und einen Wolf', 'Einen Schakal und eine Schlange'], r: '1. Samuel 17,34–36', kw: 'Bär' },
  { l: 1, q: 'Auf welchem Tier ritt Jesus in Jerusalem ein?', a: 'Auf einem Esel', w: ['Auf einem Pferd', 'Auf einem Kamel', 'Auf einem Maultier'], r: 'Matthäus 21,7; Johannes 12,14', kw: 'Esel' },
  { l: 1, q: 'In welche Tiere fuhren die ausgetriebenen Dämonen bei den Gadarenern?', a: 'In eine Herde Schweine (Säue)', w: ['In eine Herde Schafe', 'In ein Rudel Hunde', 'In eine Herde Ziegen'], r: 'Matthäus 8,31–32', kw: 'Säue' },

  { l: 2, q: 'Welche Vögel versorgten Elia am Bach Krit mit Nahrung?', a: 'Raben', w: ['Tauben', 'Adler', 'Sperlinge'], r: '1. Könige 17,6', kw: 'Raben' },
  { l: 2, q: 'Was aß Johannes der Täufer in der Wüste?', a: 'Heuschrecken und wilden Honig', w: ['Fische und Brot', 'Manna und Wachteln', 'Datteln und Feigen'], r: 'Matthäus 3,4', kw: 'Heuschrecken' },
  { l: 2, q: 'Welches Tier opferte Abraham anstelle von Isaak?', a: 'Einen Widder', w: ['Ein Lamm', 'Eine Taube', 'Ein Kalb'], r: '1. Mose 22,13', kw: 'Widder' },
  { l: 2, q: 'Welches Tier goss Aaron am Sinai aus Gold?', a: 'Ein Kalb', w: ['Einen Löwen', 'Einen Adler', 'Einen Widder'], r: '2. Mose 32,4', kw: 'Kalb' },
  { l: 2, q: 'Welches Tier krähte, nachdem Petrus Jesus verleugnet hatte?', a: 'Ein Hahn', w: ['Ein Esel', 'Ein Rabe', 'Ein Hund'], r: 'Matthäus 26,74–75', kw: 'Hahn' },

  { l: 3, q: 'Welche Vögel gab Gott Israel in der Wüste als Fleisch?', a: 'Wachteln', w: ['Tauben', 'Hühner', 'Rebhühner'], r: '2. Mose 16,13', kw: 'Wachteln' },
  { l: 3, q: 'Welches Tier machte Mose aus Erz und richtete es an einer Stange auf?', a: 'Eine Schlange', w: ['Einen Löwen', 'Einen Stier', 'Einen Adler'], r: '4. Mose 21,8–9', kw: 'Schlange' },
  { l: 3, q: 'Welches Tier biss sich auf Malta an der Hand des Paulus fest?', a: 'Eine Otter (Giftschlange)', w: ['Ein Skorpion', 'Ein Hund', 'Eine Spinne'], r: 'Apostelgeschichte 28,3', kw: 'Otter' },
  { l: 3, q: 'Was band Simson zwischen die Schwänze der Füchse?', a: 'Fackeln', w: ['Glocken', 'Steine', 'Seile'], r: 'Richter 15,4', kw: 'Fackel|Brand' },
  { l: 3, q: 'Welches Tier tötete den ungehorsamen Gottesmann aus Juda auf dem Heimweg?', a: 'Ein Löwe', w: ['Ein Bär', 'Ein Wolf', 'Eine Schlange'], r: '1. Könige 13,24', kw: 'Löwe' },

  { l: 4, q: 'Wie viele Füchse fing Simson?', a: '300', w: ['100', '30', '70'], r: 'Richter 15,4', kw: 'dreihundert' },
  { l: 4, q: 'Welche Tiere kamen aus dem Wald, nachdem junge Leute Elisa verspottet hatten?', a: 'Zwei Bärinnen', w: ['Zwei Löwen', 'Ein Rudel Wölfe', 'Wilde Hunde'], r: '2. Könige 2,24', kw: 'Bär' },
  { l: 4, q: 'Welches Tier sollte jede Familie in Ägypten zum Passah schlachten?', a: 'Ein fehlerloses Lamm', w: ['Einen jungen Stier', 'Zwei Turteltauben', 'Einen Ziegenbock für das ganze Volk'], r: '2. Mose 12,3–5', kw: 'Lamm' },
  { l: 4, q: 'Mit welchen zwei Tieren wird Jesus in Offenbarung 5 beschrieben?', a: 'Löwe und Lamm', w: ['Adler und Taube', 'Löwe und Adler', 'Lamm und Taube'], r: 'Offenbarung 5,5–6', kw: 'Lamm' },
  { l: 4, q: 'Wie sah das erste Tier in Daniels Vision in Kapitel 7 aus?', a: 'Wie ein Löwe mit Adlerflügeln', w: ['Wie ein Bär', 'Wie ein Panther mit vier Köpfen', 'Wie ein Ziegenbock'], r: 'Daniel 7,4', kw: 'Adler' },

  { l: 5, q: 'Was ließ Gott über Jonas Schattenpflanze kommen, sodass sie verdorrte?', a: 'Einen Wurm', w: ['Heuschrecken', 'Einen Ziegenbock', 'Einen Vogelschwarm'], r: 'Jona 4,7', kw: 'Wurm' },
  { l: 5, q: 'Wie heißt das gewaltige Tier in Hiob 40, das „Gras frisst wie ein Rind“?', a: 'Behemot', w: ['Leviatan', 'Rahab', 'Basilisk'], r: 'Hiob 40,15', kw: 'Behemoth' },
  { l: 5, q: 'Welche Tiere brachten Salomos Schiffe alle drei Jahre unter anderem mit?', a: 'Affen und Pfauen', w: ['Löwen und Adler', 'Kamele und Strauße', 'Elefanten und Tiger'], r: '1. Könige 10,22', kw: 'Affen' },
  { l: 5, q: 'Was fand Simson im Kadaver des Löwen, den er getötet hatte?', a: 'Einen Bienenschwarm mit Honig', w: ['Ein Wespennest', 'Einen Goldring', 'Ein Vogelnest'], r: 'Richter 14,8', kw: 'Bienen' },
  { l: 5, q: 'Was sollte Saul suchen, als er Samuel zum ersten Mal begegnete?', a: 'Die Eselinnen seines Vaters', w: ['Die Schafe seines Vaters', 'Ein verlorenes Kamel', 'Die Ziegen seines Onkels'], r: '1. Samuel 9,3', kw: 'Eselinnen' },
])
