import { ELB, LUT, make } from './make'

// Zitate: Luther 1912 (LUT) bzw. Elberfelder 1905 (ELB), beide gemeinfrei.
// Buch/Kapitel/Vers in qt nach der Zählung der Textdatei (wie englische Bibeln),
// die angezeigte Stelle r nach deutscher Zählung.

export const werSagte = make('wer-sagte', [
  { l: 1, q: 'Wer sagte: „Ich bin der Weg und die Wahrheit und das Leben“?', a: 'Jesus', w: ['Paulus', 'Petrus', 'Johannes der Täufer'], r: 'Johannes 14,6', qt: LUT(43, 14, 6) },
  { l: 1, q: 'Wer sagte: „Siehe, ich bin des HERRN Magd; mir geschehe, wie du gesagt hast“?', a: 'Maria', w: ['Elisabeth', 'Hanna', 'Rut'], r: 'Lukas 1,38', qt: LUT(42, 1, 38) },
  { l: 1, q: 'Wer fragte: „Soll ich meines Bruders Hüter sein?“', a: 'Kain', w: ['Abel', 'Esau', 'Josef'], r: '1. Mose 4,9', qt: LUT(1, 4, 9) },
  { l: 1, q: 'Wer sagte über Jesus: „Siehe, das ist Gottes Lamm, welches der Welt Sünde trägt!“', a: 'Johannes der Täufer', w: ['Petrus', 'Simeon', 'Andreas'], r: 'Johannes 1,29', qt: LUT(43, 1, 29) },
  { l: 1, q: 'Wer bekannte: „Du bist Christus, des lebendigen Gottes Sohn!“', a: 'Petrus', w: ['Thomas', 'Judas', 'Nikodemus'], r: 'Matthäus 16,16', qt: LUT(40, 16, 16) },

  { l: 2, q: 'Wer sagte: „Wo du hin gehst, da will ich auch hin gehen … Dein Volk ist mein Volk, und dein Gott ist mein Gott“?', a: 'Rut zu Noomi', w: ['Orpa zu Noomi', 'Rahel zu Jakob', 'Ester zu Mordechai'], r: 'Rut 1,16', qt: LUT(8, 1, 16) },
  { l: 2, q: 'Wer antwortete Gott in der Nacht: „Rede, denn dein Knecht hört“?', a: 'Samuel', w: ['David', 'Mose', 'Jesaja'], r: '1. Samuel 3,10', qt: LUT(9, 3, 10) },
  { l: 2, q: 'Wer sagte: „Ich aber und mein Haus wollen dem HERRN dienen“?', a: 'Josua', w: ['Mose', 'David', 'Kaleb'], r: 'Josua 24,15', qt: LUT(6, 24, 15) },
  { l: 2, q: 'Wer sagte zum Auferstandenen: „Mein HERR und mein Gott!“', a: 'Thomas', w: ['Petrus', 'Maria Magdalena', 'Johannes'], r: 'Johannes 20,28', qt: LUT(43, 20, 28) },
  { l: 2, q: 'Wer fragte Jesus: „Was ist Wahrheit?“', a: 'Pilatus', w: ['Herodes', 'Kaiphas', 'Nikodemus'], r: 'Johannes 18,38', qt: LUT(43, 18, 38) },

  { l: 3, q: 'Wer sagte: „Hier bin ich; sende mich!“', a: 'Jesaja', w: ['Jeremia', 'Jona', 'Elia'], r: 'Jesaja 6,8', qt: LUT(23, 6, 8) },
  { l: 3, q: 'Wer sagte: „Der HERR hat\'s gegeben, der HERR hat\'s genommen; der Name des HERRN sei gelobt“?', a: 'Hiob', w: ['David', 'Salomo', 'Abraham'], r: 'Hiob 1,21', qt: LUT(18, 1, 21) },
  { l: 3, q: 'Wer sagte: „Du kommst zu mir mit Schwert, Spieß und Schild; ich aber komme zu dir im Namen des HERRN Zebaoth“?', a: 'David zu Goliat', w: ['Gideon zu den Midianitern', 'Josua zum König von Jericho', 'Saul zu den Philistern'], r: '1. Samuel 17,45', qt: LUT(9, 17, 45) },
  { l: 3, q: 'Wer sagte zu einem Gelähmten: „Gold und Silber habe ich nicht; was ich aber habe, das gebe ich dir“?', a: 'Petrus', w: ['Paulus', 'Barnabas', 'Philippus'], r: 'Apostelgeschichte 3,6', qt: LUT(44, 3, 6) },
  { l: 3, q: 'Wer sagte zu seinen Brüdern: „Ihr gedachtet\'s böse mit mir zu machen; aber Gott gedachte es gut zu machen“?', a: 'Josef', w: ['Jakob', 'Benjamin', 'David'], r: '1. Mose 50,20', qt: LUT(1, 50, 20) },

  { l: 4, q: 'Wer sagte, bevor sie ungerufen zum König ging: „Komme ich um, so komme ich um“?', a: 'Ester', w: ['Rut', 'Abigajil', 'Debora'], r: 'Ester 4,16', qt: LUT(17, 4, 16) },
  { l: 4, q: 'Wer sagte zu Paulus: „Es fehlt nicht viel, du überredest mich, daß ich ein Christ würde“?', a: 'König Agrippa', w: ['Festus', 'Felix', 'Gallio'], r: 'Apostelgeschichte 26,28', qt: LUT(44, 26, 28) },
  { l: 4, q: 'Wer sagte über Jesus: „Er muß wachsen, ich aber muß abnehmen“?', a: 'Johannes der Täufer', w: ['Paulus', 'Petrus', 'Simeon'], r: 'Johannes 3,30', qt: LUT(43, 3, 30) },
  { l: 4, q: 'Wer rief unter Tränen: „Ich glaube, lieber HERR, hilf meinem Unglauben!“', a: 'Der Vater eines besessenen Jungen', w: ['Thomas', 'Der Hauptmann von Kapernaum', 'Jairus'], r: 'Markus 9,24', qt: LUT(41, 9, 24) },
  { l: 4, q: 'Wer bat Jesus: „HERR, gedenke an mich, wenn du in dein Reich kommst!“', a: 'Ein Übeltäter am Kreuz', w: ['Der Hauptmann unter dem Kreuz', 'Petrus', 'Josef von Arimathäa'], r: 'Lukas 23,42', qt: LUT(42, 23, 42) },

  { l: 5, q: 'Wer fragte Paulus und Silas: „Liebe Herren, was soll ich tun, daß ich selig werde?“', a: 'Der Kerkermeister in Philippi', w: ['Der Kämmerer aus Äthiopien', 'Der Hauptmann Kornelius', 'Die Purpurhändlerin Lydia'], r: 'Apostelgeschichte 16,30', qt: LUT(44, 16, 30) },
  { l: 5, q: 'Wer schrieb: „Ich habe einen guten Kampf gekämpft, ich habe den Lauf vollendet, ich habe Glauben gehalten“?', a: 'Paulus', w: ['Petrus', 'Johannes', 'Jakobus'], r: '2. Timotheus 4,7', qt: LUT(55, 4, 7) },
  { l: 5, q: 'Wer sagte mitten im Leid: „Aber ich weiß, daß mein Erlöser lebt“?', a: 'Hiob', w: ['Jeremia', 'David', 'Jona'], r: 'Hiob 19,25', qt: LUT(18, 19, 25) },
  { l: 5, q: 'Wer fragte: „Sollte dem HERRN etwas unmöglich sein?“', a: 'Der HERR selbst (zu Abraham)', w: ['Sara', 'Mose', 'Der Engel Gabriel'], r: '1. Mose 18,13–14', qt: LUT(1, 18, 14) },
  { l: 5, q: 'Wer rief: „Bin ich denn ein Hund, daß du mit Stecken zu mir kommst?“', a: 'Goliat', w: ['Saul', 'Nabal', 'Simei'], r: '1. Samuel 17,43', qt: LUT(9, 17, 43) },
])

export const vers = make('vers', [
  { l: 1, q: '„Also hat Gott die ___ geliebt, daß er seinen eingeborenen Sohn gab“', a: 'Welt', w: ['Menschen', 'Kinder', 'Sünder'], r: 'Johannes 3,16 (Luther 1912)', qt: LUT(43, 3, 16) },
  { l: 1, q: '„Der HERR ist mein ___; mir wird nichts mangeln.“', a: 'Hirte', w: ['Helfer', 'König', 'Retter'], r: 'Psalm 23,1 (Luther 1912)', qt: LUT(19, 23, 1) },
  { l: 1, q: '„Am Anfang schuf Gott ___ und Erde.“', a: 'Himmel', w: ['Licht', 'Wasser', 'Sonne'], r: '1. Mose 1,1 (Luther 1912)', qt: LUT(1, 1, 1) },
  { l: 1, q: '„Ich bin der Weg und die ___ und das Leben“', a: 'Wahrheit', w: ['Tür', 'Liebe', 'Hoffnung'], r: 'Johannes 14,6 (Luther 1912)', qt: LUT(43, 14, 6) },
  { l: 1, q: '„Ich bin das ___ der Welt; wer mir nachfolgt, der wird nicht wandeln in der Finsternis“', a: 'Licht', w: ['Brot', 'Salz', 'Leben'], r: 'Johannes 8,12 (Luther 1912)', qt: LUT(43, 8, 12) },

  { l: 2, q: '„Dein Wort ist ___ meinem Fuße und Licht für meinen Pfad.“', a: 'Leuchte', w: ['Stütze', 'Führer', 'Wegweiser'], r: 'Psalm 119,105 (Elberfelder 1905)', qt: ELB(19, 119, 105) },
  { l: 2, q: '„Ich vermag alles durch den, der mich ___ macht, Christus.“', a: 'mächtig', w: ['stark', 'frei', 'froh'], r: 'Philipper 4,13 (Luther 1912)', qt: LUT(50, 4, 13) },
  { l: 2, q: '„Kommet her zu mir alle, die ihr mühselig und beladen seid; ich will euch ___.“', a: 'erquicken', w: ['trösten', 'stärken', 'tragen'], r: 'Matthäus 11,28 (Luther 1912)', qt: LUT(40, 11, 28) },
  { l: 2, q: '„Gott ist die ___; und wer in der ___ bleibt, der bleibt in Gott und Gott in ihm.“', a: 'Liebe', w: ['Wahrheit', 'Gnade', 'Treue'], r: '1. Johannes 4,16 (Luther 1912)', qt: LUT(62, 4, 16) },
  { l: 2, q: '„Ihr seid das ___ der Erde.“', a: 'Salz', w: ['Licht', 'Brot', 'Herz'], r: 'Matthäus 5,13 (Luther 1912)', qt: LUT(40, 5, 13) },

  { l: 3, q: '„Es ist aber der Glaube eine gewisse ___ des, das man hofft, und ein Nichtzweifeln an dem, das man nicht sieht.“', a: 'Zuversicht', w: ['Hoffnung', 'Gewissheit', 'Erkenntnis'], r: 'Hebräer 11,1 (Luther 1912)', qt: LUT(58, 11, 1) },
  { l: 3, q: '„Denn der Tod ist der Sünde ___; aber die Gabe Gottes ist das ewige Leben in Christo Jesu, unserm HERRN.“', a: 'Sold', w: ['Strafe', 'Ende', 'Preis'], r: 'Römer 6,23 (Luther 1912)', qt: LUT(45, 6, 23) },
  { l: 3, q: '„Des HERRN Furcht ist Anfang der ___.“', a: 'Erkenntnis', w: ['Weisheit', 'Gerechtigkeit', 'Liebe'], r: 'Sprüche 1,7 (Luther 1912)', qt: LUT(20, 1, 7), n: 'Ähnlich, aber mit „Weisheit“: Sprüche 9,10.' },
  { l: 3, q: '„… die auf den HERRN harren, kriegen neue Kraft, daß sie auffahren mit Flügeln wie ___“', a: 'Adler', w: ['Tauben', 'Engel', 'Falken'], r: 'Jesaja 40,31 (Luther 1912)', qt: LUT(23, 40, 31) },
  { l: 3, q: '„Ich bin die ___ und das Leben. Wer an mich glaubt, der wird leben, ob er gleich stürbe“', a: 'Auferstehung', w: ['Wahrheit', 'Tür', 'Hoffnung'], r: 'Johannes 11,25 (Luther 1912)', qt: LUT(43, 11, 25) },

  { l: 4, q: '„Wir wissen aber, daß denen, die Gott lieben, alle Dinge zum ___ dienen“', a: 'Besten', w: ['Segen', 'Heil', 'Frieden'], r: 'Römer 8,28 (Luther 1912)', qt: LUT(45, 8, 28) },
  { l: 4, q: '„Die Frucht aber des Geistes ist Liebe, Freude, ___, Geduld, Freundlichkeit …“', a: 'Friede', w: ['Weisheit', 'Stärke', 'Demut'], r: 'Galater 5,22 (Luther 1912)', qt: LUT(48, 5, 22) },
  { l: 4, q: '„Denn aus ___ seid ihr selig geworden durch den Glauben, und das nicht aus euch: Gottes Gabe ist es“', a: 'Gnade', w: ['Liebe', 'Barmherzigkeit', 'Gerechtigkeit'], r: 'Epheser 2,8 (Luther 1912)', qt: LUT(49, 2, 8) },
  { l: 4, q: '„Jesus Christus gestern und heute und derselbe auch in ___.“', a: 'Ewigkeit', w: ['Zukunft', 'aller Welt', 'Herrlichkeit'], r: 'Hebräer 13,8 (Luther 1912)', qt: LUT(58, 13, 8) },
  { l: 4, q: '„Verlaß dich auf den HERRN von ganzem Herzen und verlaß dich nicht auf deinen ___“', a: 'Verstand', w: ['Reichtum', 'Nächsten', 'Arm'], r: 'Sprüche 3,5 (Luther 1912)', qt: LUT(20, 3, 5) },

  { l: 5, q: '„Es ist dir gesagt, Mensch, was gut ist … nämlich Gottes Wort halten und Liebe üben und ___ sein vor deinem Gott.“', a: 'demütig', w: ['fröhlich', 'treu', 'still'], r: 'Micha 6,8 (Luther 1912)', qt: LUT(33, 6, 8) },
  { l: 5, q: '„Die Güte des HERRN ist\'s, daß wir nicht gar aus sind; seine Barmherzigkeit hat noch kein Ende, sondern sie ist alle ___ neu“', a: 'Morgen', w: ['Tage', 'Stunden', 'Zeit'], r: 'Klagelieder 3,22–23 (Luther 1912)', qt: LUT(25, 3, 22, 23) },
  { l: 5, q: '„Denn alle Schrift, von Gott eingegeben, ist nütze zur ___, zur Strafe, zur Besserung, zur Züchtigung in der Gerechtigkeit“', a: 'Lehre', w: ['Freude', 'Weisheit', 'Ermahnung'], r: '2. Timotheus 3,16 (Luther 1912)', qt: LUT(55, 3, 16) },
  { l: 5, q: '„Ein jegliches hat seine ___, und alles Vornehmen unter dem Himmel hat seine Stunde.“', a: 'Zeit', w: ['Ordnung', 'Weise', 'Grenze'], r: 'Prediger 3,1 (Luther 1912)', qt: LUT(21, 3, 1) },
  { l: 5, q: '„Lehre uns bedenken, daß wir sterben müssen, auf daß wir ___ werden.“', a: 'klug', w: ['demütig', 'fromm', 'still'], r: 'Psalm 90,12 (Luther 1912)', qt: LUT(19, 90, 12) },
])

export const buecher = make('buecher', [
  { l: 1, q: 'Mit welchem Buch beginnt die Bibel?', a: '1. Mose (Genesis)', w: ['Matthäus', 'Psalmen', 'Johannes'], r: '1. Mose 1,1', kw: 'Anfang' },
  { l: 1, q: 'Welches ist das letzte Buch der Bibel?', a: 'Offenbarung', w: ['Judas', 'Maleachi', 'Apostelgeschichte'], r: 'Offenbarung 22,21', kw: 'Gnade' },
  { l: 1, q: 'Wie viele Bücher hat die Bibel?', a: '66', w: ['50', '70', '72'], r: '39 Bücher im AT + 27 im NT' },
  { l: 1, q: 'Welches Buch enthält 150 Lieder und Gebete?', a: 'Psalmen', w: ['Sprüche', 'Hoheslied', 'Klagelieder'], r: 'Psalm 1–150' },
  { l: 1, q: 'Welche vier Bücher berichten vom Leben Jesu?', a: 'Matthäus, Markus, Lukas, Johannes', w: ['Matthäus, Markus, Lukas, Apostelgeschichte', 'Matthäus, Lukas, Johannes, Römer', 'Markus, Lukas, Johannes, Judas'], r: 'Die vier Evangelien' },

  { l: 2, q: 'Welches Buch folgt direkt auf die vier Evangelien?', a: 'Apostelgeschichte', w: ['Römer', 'Offenbarung', 'Hebräer'], r: 'Reihenfolge des NT' },
  { l: 2, q: 'Wie viele Bücher hat das Neue Testament?', a: '27', w: ['39', '21', '30'], r: 'Matthäus bis Offenbarung' },
  { l: 2, q: 'Wie viele Bücher hat das Alte Testament?', a: '39', w: ['27', '46', '50'], r: '1. Mose bis Maleachi' },
  { l: 2, q: 'Welches Buch erzählt von einer Moabiterin, die Boas heiratet?', a: 'Rut', w: ['Ester', 'Richter', 'Hoheslied'], r: 'Rut 4,13', kw: 'Boas' },
  { l: 2, q: 'Welches Buch beginnt mit: „Im Anfang war das Wort“?', a: 'Johannesevangelium', w: ['1. Mose', 'Markusevangelium', '1. Johannesbrief'], r: 'Johannes 1,1', kw: 'Wort' },

  { l: 3, q: 'Welches ist das kürzeste Buch des Alten Testaments (21 Verse)?', a: 'Obadja', w: ['Haggai', 'Nahum', 'Jona'], r: 'Obadja 1–21' },
  { l: 3, q: 'Welches Buch steht zwischen Nehemia und Hiob?', a: 'Ester', w: ['Esra', 'Psalmen', 'Rut'], r: 'Reihenfolge des AT' },
  { l: 3, q: 'In welchem Brief steht: „Freuet euch in dem HERRN allewege“?', a: 'Philipper', w: ['Epheser', 'Kolosser', 'Galater'], r: 'Philipper 4,4', kw: 'allewege' },
  { l: 3, q: 'Welches ist das letzte Buch des Alten Testaments?', a: 'Maleachi', w: ['Sacharja', 'Haggai', 'Daniel'], r: 'Reihenfolge des AT' },
  { l: 3, q: 'In welchem Buch steht die Geschichte vom Turmbau zu Babel?', a: '1. Mose', w: ['2. Mose', 'Daniel', 'Jesaja'], r: '1. Mose 11,1–9', kw: 'Babel' },

  { l: 4, q: 'In welchem Brief steht die Beschreibung der „Waffenrüstung Gottes“?', a: 'Epheser', w: ['Galater', 'Kolosser', 'Römer'], r: 'Epheser 6,11–17', kw: 'Waffenrüstung' },
  { l: 4, q: 'In welchem biblischen Buch wird Gott kein einziges Mal ausdrücklich erwähnt?', a: 'Ester', w: ['Rut', 'Jona', 'Obadja'], r: 'Buch Ester' },
  { l: 4, q: 'In welchem Kapitel steht: „Die Liebe ist langmütig und freundlich“?', a: '1. Korinther 13', w: ['Römer 12', '1. Johannes 4', 'Galater 5'], r: '1. Korinther 13,4', kw: 'langmütig' },
  { l: 4, q: 'Welches Buch steht zwischen Amos und Jona?', a: 'Obadja', w: ['Micha', 'Joel', 'Nahum'], r: 'Reihenfolge des AT' },
  { l: 4, q: 'In welchem Brief bittet Paulus für den entlaufenen Sklaven Onesimus?', a: 'Philemon', w: ['Titus', '2. Timotheus', 'Galater'], r: 'Philemon 10', kw: 'Onesimus' },

  { l: 5, q: 'Wie viele Verse hat Psalm 119, das längste Kapitel der Bibel?', a: '176', w: ['150', '119', '200'], r: 'Psalm 119,176', kw: 'verirrt', n: 'Psalm 119 hat 22 Abschnitte zu je 8 Versen – einen für jeden Buchstaben des hebräischen Alphabets.' },
  { l: 5, q: 'Welches Buch der Bibel hat die meisten Kapitel?', a: 'Psalmen (150)', w: ['Jesaja (66)', 'Jeremia (52)', '1. Mose (50)'], r: 'Psalm 1–150' },
  { l: 5, q: 'Welches Buch steht zwischen Zefanja und Sacharja?', a: 'Haggai', w: ['Maleachi', 'Nahum', 'Habakuk'], r: 'Reihenfolge des AT' },
  { l: 5, q: 'Welche zwei Bücher der Bibel tragen den Namen einer Frau?', a: 'Rut und Ester', w: ['Rut und Debora', 'Ester und Hanna', 'Maria und Rut'], r: 'Bücher Rut und Ester' },
  { l: 5, q: 'An wen sind das Lukasevangelium und die Apostelgeschichte gerichtet?', a: 'Theophilus', w: ['Timotheus', 'Titus', 'Philemon'], r: 'Lukas 1,3; Apostelgeschichte 1,1', kw: 'Theophil' },
])

export const tradition = make('tradition', [
  { l: 1, q: 'Welche Frucht aß Eva laut Bibel?', a: 'Die Bibel nennt keine bestimmte Frucht', w: ['Einen Apfel', 'Eine Feige', 'Einen Granatapfel'], r: '1. Mose 3,6', kw: 'Frucht', n: 'Der Text spricht nur von der „Frucht“ des Baumes. Der Apfel ist Tradition.' },
  { l: 1, q: 'Wie viele Weise aus dem Morgenland nennt die Bibel?', a: 'Die Bibel nennt keine Zahl', w: ['Drei', 'Zwölf', 'Zwei'], r: 'Matthäus 2,1.11', kw: 'Weisen', n: 'Genannt werden drei Gaben – daraus entstand die Tradition von drei Weisen.' },
  { l: 1, q: 'Waren die Weisen aus dem Morgenland laut Bibel Könige?', a: 'Nein, die Bibel nennt sie „Weise“', w: ['Ja, drei Könige', 'Ja, Könige aus Persien', 'Ja, Könige aus Saba'], r: 'Matthäus 2,1', kw: 'Weisen' },
  { l: 1, q: 'Stammt der Satz „Hilf dir selbst, so hilft dir Gott“ aus der Bibel?', a: 'Nein, er steht nicht in der Bibel', w: ['Ja, aus den Sprüchen', 'Ja, aus den Psalmen', 'Ja, aus dem Jakobusbrief'], r: 'kommt in der Bibel nicht vor', n: 'Ein Sprichwort – die Bibel betont eher das Vertrauen auf Gott (z. B. Sprüche 3,5).' },
  { l: 1, q: 'Werden Ochs und Esel bei der Geburt Jesu in den Evangelien erwähnt?', a: 'Nein, erwähnt wird nur die Krippe', w: ['Ja, in Lukas 2', 'Ja, in Matthäus 2', 'Ja, in Johannes 1'], r: 'Lukas 2,7', kw: 'Krippe' },

  { l: 2, q: 'Wie viele Tiere sollte Noah laut 1. Mose 7 mit in die Arche nehmen?', a: 'Von reinen Tieren je sieben, von unreinen je ein Paar', w: ['Von allen Tieren genau zwei', 'Von allen Tieren je sieben', 'Von allen Tieren nur eines'], r: '1. Mose 7,2–3', kw: 'sieben' },
  { l: 2, q: 'War Maria Magdalena laut Bibel eine Prostituierte?', a: 'Nein, das sagt die Bibel nicht – Jesus hatte sieben Dämonen aus ihr ausgetrieben', w: ['Ja, in Lukas 7', 'Ja, in Johannes 8', 'Ja, in Markus 14'], r: 'Lukas 8,2', kw: 'sieben' },
  { l: 2, q: 'Wo fanden die Weisen das Kind Jesus laut Matthäus?', a: 'In einem Haus', w: ['In einem Stall', 'In einer Herberge', 'Im Tempel'], r: 'Matthäus 2,11', kw: 'Haus' },
  { l: 2, q: 'Sagt die Bibel, dass Geld die Wurzel allen Übels ist?', a: 'Nein – sie nennt die Geldgier (den Geiz) eine Wurzel alles Übels', w: ['Ja, wörtlich so', 'Ja, in den Sprüchen', 'Das Thema kommt nicht vor'], r: '1. Timotheus 6,10', kw: 'Wurzel' },
  { l: 2, q: 'Steht „Sauberkeit kommt gleich nach Frömmigkeit“ in der Bibel?', a: 'Nein, das steht nicht in der Bibel', w: ['Ja, in 3. Mose', 'Ja, in den Sprüchen', 'Ja, im Titusbrief'], r: 'kommt in der Bibel nicht vor' },

  { l: 3, q: 'Hatte Mose laut Bibel Hörner, als er vom Sinai kam?', a: 'Nein – die Haut seines Angesichts glänzte', w: ['Ja, kleine Hörner aus Licht', 'Ja, als Zeichen der Kraft', 'Ja, aber nur für einen Tag'], r: '2. Mose 34,29', kw: 'glänzte', n: 'Die „Hörner“ gehen auf eine Übersetzung der lateinischen Vulgata zurück.' },
  { l: 3, q: 'Ritt Maria laut Bibel auf einem Esel nach Bethlehem?', a: 'Ein Esel wird nicht erwähnt', w: ['Ja, Lukas 2,4', 'Ja, Matthäus 1,24', 'Nein, auf einem Kamel'], r: 'Lukas 2,4–5', kw: 'Bethlehem' },
  { l: 3, q: 'Sagt die Bibel, wie alt Jesus war, als er öffentlich auftrat?', a: 'Ja – etwa dreißig Jahre', w: ['Nein, das steht nicht in der Bibel', 'Ja – genau 33 Jahre', 'Ja – zwölf Jahre'], r: 'Lukas 3,23', kw: 'dreißig' },
  { l: 3, q: 'Verkaufte Esau sein Erstgeburtsrecht wirklich für ein Linsengericht?', a: 'Ja, für Brot und ein Linsengericht', w: ['Nein, für Gold', 'Nein, für ein Schaf', 'Das steht nur in jüdischer Tradition'], r: '1. Mose 25,34', kw: 'Linsen' },
  { l: 3, q: 'Wie hieß laut Bibel die Tochter der Herodias, die vor Herodes tanzte?', a: 'Die Bibel nennt ihren Namen nicht', w: ['Salome', 'Drusilla', 'Bernike'], r: 'Markus 6,22', kw: 'Tochter', n: 'Der Name Salome stammt vom Geschichtsschreiber Josephus.' },

  { l: 4, q: 'Wird der Teufel in 1. Mose 3 beim Namen genannt?', a: 'Nein, dort heißt es „die Schlange“', w: ['Ja, als Satan', 'Ja, als Luzifer', 'Ja, als Beelzebub'], r: '1. Mose 3,1; Offenbarung 12,9', kw: 'Schlange', n: 'Erst Offenbarung 12,9 nennt die „alte Schlange“ den Teufel und Satan.' },
  { l: 4, q: 'Welche Gaben brachten die Weisen laut Bibel?', a: 'Gold, Weihrauch und Myrrhe', w: ['Gold, Silber und Edelsteine', 'Weihrauch, Öl und Wein', 'Gold, Myrrhe und Brot'], r: 'Matthäus 2,11', kw: 'Myrrhe' },
  { l: 4, q: 'Nennt die Bibel ein Datum für die Geburt Jesu?', a: 'Nein, kein Tag und kein Monat', w: ['Ja, den 25. Dezember', 'Ja, den 6. Januar', 'Ja, den 24. Dezember'], r: 'Lukas 2,1–7', kw: 'gebar' },
  { l: 4, q: 'Steht in Lukas 2 ausdrücklich, dass die Engel bei den Hirten sangen?', a: 'Nein – sie lobten Gott und sprachen', w: ['Ja, sie sangen ein Lied', 'Ja, sie sangen und spielten Harfe', 'Ja, sie sangen Psalm 23'], r: 'Lukas 2,13–14', kw: 'sprachen' },
  { l: 4, q: 'Was war der Baum, von dem Adam und Eva nicht essen sollten?', a: 'Der Baum der Erkenntnis des Guten und Bösen', w: ['Ein Apfelbaum', 'Ein Feigenbaum', 'Ein Ölbaum'], r: '1. Mose 2,17', kw: 'Erkenntnis' },

  { l: 5, q: 'Fiel Saulus vor Damaskus laut Bibel vom Pferd?', a: 'Ein Pferd wird nicht erwähnt – er fiel auf die Erde', w: ['Ja, vom Pferd', 'Ja, vom Kamel', 'Ja, vom Esel'], r: 'Apostelgeschichte 9,4', kw: 'Erde' },
  { l: 5, q: 'Kennt die Bibel eine Liste namens „Sieben Todsünden“?', a: 'Nein – aber Sprüche 6 nennt sieben Dinge, die Gott ein Gräuel sind', w: ['Ja, im Römerbrief', 'Ja, in 3. Mose', 'Ja, in der Bergpredigt'], r: 'Sprüche 6,16–19', kw: 'sieben' },
  { l: 5, q: 'Welcher Engel wird in der Bibel ausdrücklich „Erzengel“ genannt?', a: 'Michael', w: ['Gabriel', 'Raphael', 'Uriel'], r: 'Judas 9', kw: 'Michael', n: 'Gabriel wird als Engel genannt (Lukas 1,19), aber nicht als Erzengel.' },
  { l: 5, q: 'Nennt die Bibel Golgatha einen Berg oder Hügel?', a: 'Nein – sie spricht von der „Schädelstätte“', w: ['Ja, einen Berg', 'Ja, einen Hügel vor der Stadt', 'Ja, einen Teil des Ölbergs'], r: 'Johannes 19,17', kw: 'Schädelstätte|Schädel' },
  { l: 5, q: 'Kommt das Bild „Glaube, der Berge versetzt“ in der Bibel vor?', a: 'Ja, z. B. in Matthäus 17 und 1. Korinther 13', w: ['Nein, ein Sprichwort', 'Nur im AT bei Jesaja', 'Nein, aus Luthers Tischreden'], r: 'Matthäus 17,20; 1. Korinther 13,2', kw: 'Berg' },
])
