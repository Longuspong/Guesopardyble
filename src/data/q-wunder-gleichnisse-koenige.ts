import { make } from './make'

export const wunder = make('wunder', [
  { l: 1, q: 'Was verwandelte Jesus auf der Hochzeit zu Kana?', a: 'Wasser in Wein', w: ['Steine in Brot', 'Wasser in Öl', 'Brot in Fisch'], r: 'Johannes 2,9', kw: 'Wein' },
  { l: 1, q: 'Wen erweckte Jesus auf, nachdem er schon vier Tage im Grab gelegen hatte?', a: 'Lazarus', w: ['Jairus', 'Zachäus', 'Bartimäus'], r: 'Johannes 11,39–44' },
  { l: 1, q: 'Wie kam Jesus in der Nacht zu seinen Jüngern im Boot?', a: 'Er ging auf dem Wasser', w: ['Er schwamm', 'Er kam auf einer Wolke', 'Er ritt auf einem Esel durchs Wasser'], r: 'Matthäus 14,25', kw: 'Meer' },
  { l: 1, q: 'Was geschah, als Mose seine Hand über das Meer ausstreckte?', a: 'Das Wasser teilte sich', w: ['Das Meer fror zu', 'Es regnete Feuer', 'Ein Sturm kam auf'], r: '2. Mose 14,21', kw: 'Wasser' },
  { l: 1, q: 'Wie hieß das Brot, das Gott Israel in der Wüste vom Himmel gab?', a: 'Manna', w: ['Matze', 'Honigbrot', 'Schaubrot'], r: '2. Mose 16,31', kw: 'Man$' },

  { l: 2, q: 'Wie viele Männer wurden mit fünf Broten und zwei Fischen satt?', a: 'Etwa 5000', w: ['Etwa 3000', 'Etwa 500', 'Etwa 12.000'], r: 'Johannes 6,10', kw: 'fünftausend' },
  { l: 2, q: 'Was geschah mit den Mauern Jerichos, als das Volk ein großes Feldgeschrei machte?', a: 'Sie fielen um', w: ['Sie öffneten sich wie ein Tor', 'Sie brannten nieder', 'Sie versanken im Boden'], r: 'Josua 6,20', kw: 'Mauer' },
  { l: 2, q: 'Welches Zeichen setzte Gott nach der Flut für seinen Bund mit Noah?', a: 'Einen Regenbogen', w: ['Einen Stern', 'Eine Wolkensäule', 'Einen Ölbaum'], r: '1. Mose 9,13', kw: 'Bogen' },
  { l: 2, q: 'Was geschah mit Daniels drei Freunden im Feuerofen?', a: 'Sie blieben unversehrt', w: ['Sie wurden leicht verbrannt', 'Der Ofen erlosch sofort', 'Sie wurden vorher befreit'], r: 'Daniel 3,27', kw: 'Feuer' },
  { l: 2, q: 'Wie wurde Daniel in der Löwengrube bewahrt?', a: 'Gott sandte seinen Engel und verschloss den Löwen den Rachen', w: ['Die Löwen waren satt', 'Der König holte ihn sofort heraus', 'Die Löwen schliefen'], r: 'Daniel 6,23', kw: 'Rachen' },

  { l: 3, q: 'Wer wurde vom Aussatz rein, nachdem er sich siebenmal im Jordan untertauchte?', a: 'Naaman', w: ['Gehasi', 'Hiskia', 'Hasael'], r: '2. Könige 5,14', kw: 'siebenmal' },
  { l: 3, q: 'Was blieb stehen, als Josua bei Gibeon kämpfte?', a: 'Sonne und Mond', w: ['Die Sterne', 'Die Wolken', 'Der Wind'], r: 'Josua 10,13', kw: 'Sonne' },
  { l: 3, q: 'Welcher Prophet fuhr im Wetter zum Himmel, nachdem ein feuriger Wagen erschien?', a: 'Elia', w: ['Elisa', 'Mose', 'Jesaja'], r: '2. Könige 2,11' },
  { l: 3, q: 'Was ließ Elisa auf dem Wasser schwimmen?', a: 'Ein Axteisen', w: ['Einen Stein', 'Eine Krone', 'Einen Krug'], r: '2. Könige 6,5–6', kw: 'Eisen' },
  { l: 3, q: 'Welches Tier redete mit Bileam?', a: 'Seine Eselin', w: ['Ein Kamel', 'Ein Rabe', 'Ein Löwe'], r: '4. Mose 22,28', kw: 'Eselin' },

  { l: 4, q: 'Was geschah über Nacht mit Aarons Stab in der Stiftshütte?', a: 'Er grünte, blühte und trug Mandeln', w: ['Er zerbrach in zwölf Teile', 'Er fing Feuer', 'Er wurde zu Gold'], r: '4. Mose 17,23', kw: 'Mandeln' },
  { l: 4, q: 'Was fiel vom Himmel auf Elias Opfer auf dem Karmel?', a: 'Feuer des HERRN', w: ['Regen', 'Hagel', 'Manna'], r: '1. Könige 18,38', kw: 'Feuer' },
  { l: 4, q: 'Wen weckte Petrus in Joppe vom Tod auf?', a: 'Tabita (Dorkas)', w: ['Lydia', 'Eutychus', 'Rhode'], r: 'Apostelgeschichte 9,36–40', kw: 'Tabea|Tabitha' },
  { l: 4, q: 'Welcher junge Mann fiel während einer Predigt des Paulus aus dem Fenster und wurde wieder lebendig?', a: 'Eutychus', w: ['Timotheus', 'Tychikus', 'Johannes Markus'], r: 'Apostelgeschichte 20,9–12' },
  { l: 4, q: 'Was war die erste Plage über Ägypten?', a: 'Wasser wurde zu Blut', w: ['Frösche', 'Heuschrecken', 'Finsternis'], r: '2. Mose 7,20', kw: 'Blut' },

  { l: 5, q: 'Was war die zehnte und letzte Plage über Ägypten?', a: 'Der Tod aller Erstgeburt', w: ['Finsternis', 'Heuschrecken', 'Hagel'], r: '2. Mose 12,29', kw: 'Erstgeburt' },
  { l: 5, q: 'Welches Zeichen gab Gott dem kranken König Hiskia?', a: 'Der Schatten ging zehn Stufen zurück', w: ['Der Jordan floss rückwärts', 'Ein Stern erschien am Tag', 'Der Tempel bebte'], r: '2. Könige 20,9–11', kw: 'Schatten' },
  { l: 5, q: 'Wo fand Petrus auf Jesu Wort das Geld für die Tempelsteuer?', a: 'Im Maul eines Fisches', w: ['Unter einem Stein', 'In einem Krug', 'In seinem Netz'], r: 'Matthäus 17,27', kw: 'Fisch' },
  { l: 5, q: 'Was geschah mit Mirjam, nachdem sie gegen Mose geredet hatte?', a: 'Sie wurde aussätzig', w: ['Sie wurde blind', 'Sie wurde stumm', 'Sie wurde lahm'], r: '4. Mose 12,10', kw: 'aussätzig' },
  { l: 5, q: 'Welches Zeichen erbat Gideon in der zweiten Nacht mit dem Fell?', a: 'Das Fell sollte trocken bleiben, aber ringsum Tau sein', w: ['Das Fell sollte Feuer fangen', 'Das Fell sollte weiß wie Schnee werden', 'Eine Taube sollte sich auf das Fell setzen'], r: 'Richter 6,39–40', kw: 'Fell' },
])

export const gleichnisse = make('gleichnisse', [
  { l: 1, q: 'Wer half im Gleichnis dem Mann, der unter die Räuber gefallen war?', a: 'Ein Samariter', w: ['Ein Priester', 'Ein Levit', 'Ein Pharisäer'], r: 'Lukas 10,33', kw: 'Samariter' },
  { l: 1, q: 'Was tat der Vater, als er den verlorenen Sohn von Weitem kommen sah?', a: 'Er lief ihm entgegen und fiel ihm um den Hals', w: ['Er schickte ihn weg', 'Er machte ihn zum Knecht', 'Er ließ ihn vor der Tür warten'], r: 'Lukas 15,20', kw: 'Hals' },
  { l: 1, q: 'Wie viele Schafe ließ der Hirte zurück, um das eine verlorene zu suchen?', a: '99', w: ['9', '49', '100'], r: 'Lukas 15,4', kw: 'neunundneunzig' },
  { l: 1, q: 'Worauf baute der kluge Mann sein Haus?', a: 'Auf einen Felsen', w: ['Auf Sand', 'Auf Holz', 'Auf einen Hügel'], r: 'Matthäus 7,24', kw: 'Fels' },
  { l: 1, q: 'Was suchte die Frau im Gleichnis mit Licht und Besen?', a: 'Eine verlorene Silbermünze (Groschen)', w: ['Einen Ring', 'Ein Schaf', 'Einen Schlüssel'], r: 'Lukas 15,8', kw: 'Groschen' },

  { l: 2, q: 'Wie viele der zehn Jungfrauen waren klug?', a: '5', w: ['3', '7', '1'], r: 'Matthäus 25,2', kw: 'fünf' },
  { l: 2, q: 'Welches kleine Samenkorn wird im Gleichnis zu einem großen Baum?', a: 'Ein Senfkorn', w: ['Ein Weizenkorn', 'Ein Gerstenkorn', 'Ein Feigenkern'], r: 'Matthäus 13,31–32', kw: 'Senfkorn' },
  { l: 2, q: 'Welche Tiere musste der verlorene Sohn in der Fremde hüten?', a: 'Schweine (Säue)', w: ['Schafe', 'Ziegen', 'Kamele'], r: 'Lukas 15,15', kw: 'Säue' },
  { l: 2, q: 'Im Gleichnis vom Sämann: Wohin fiel der Same, den die Vögel fraßen?', a: 'An den Weg', w: ['Auf felsigen Boden', 'Unter die Dornen', 'Auf gutes Land'], r: 'Matthäus 13,4', kw: 'Weg' },
  { l: 2, q: 'Wer ging im Gleichnis vom Pharisäer und Zöllner gerechtfertigt nach Hause?', a: 'Der Zöllner', w: ['Der Pharisäer', 'Beide', 'Keiner von beiden'], r: 'Lukas 18,14', kw: 'gerechtfertigt' },

  { l: 3, q: 'Wie viele Zentner (Talente) bekam der erste Knecht im Gleichnis?', a: '5', w: ['10', '2', '1'], r: 'Matthäus 25,15', kw: 'fünf' },
  { l: 3, q: 'Was tat der Knecht, der nur einen Zentner bekommen hatte?', a: 'Er vergrub ihn in der Erde', w: ['Er verlor ihn', 'Er gab ihn den Armen', 'Er verdoppelte ihn'], r: 'Matthäus 25,18', kw: 'Erde' },
  { l: 3, q: 'Was säte der Feind nachts unter den Weizen?', a: 'Unkraut', w: ['Dornen', 'Disteln', 'Steine'], r: 'Matthäus 13,25', kw: 'Unkraut' },
  { l: 3, q: 'Was fand der Kaufmann, für den er alles verkaufte, was er hatte?', a: 'Eine kostbare Perle', w: ['Einen goldenen Becher', 'Eine Königskrone', 'Einen Siegelring'], r: 'Matthäus 13,45–46', kw: 'Perle' },
  { l: 3, q: 'Was bekamen die Arbeiter im Weinberg, die erst zur elften Stunde kamen?', a: 'Einen Groschen – so viel wie alle', w: ['Den halben Lohn', 'Gar nichts', 'Nur ein Stück Brot'], r: 'Matthäus 20,9–10', kw: 'Groschen' },

  { l: 4, q: 'Wie hieß der arme Mann vor der Tür des Reichen?', a: 'Lazarus', w: ['Bartimäus', 'Zachäus', 'Simon'], r: 'Lukas 16,20' },
  { l: 4, q: 'Was wollte der reiche Kornbauer bauen?', a: 'Größere Scheunen', w: ['Einen Turm', 'Einen Tempel', 'Ein Schiff'], r: 'Lukas 12,18', kw: 'Scheune' },
  { l: 4, q: 'Wie viel schuldete der unbarmherzige Knecht seinem König?', a: '10.000 Zentner (Talente)', w: ['100 Groschen', '1000 Zentner', '50 Groschen'], r: 'Matthäus 18,24', kw: 'zehntausend' },
  { l: 4, q: 'Was taten die bösen Weingärtner mit dem Sohn des Weinbergbesitzers?', a: 'Sie töteten ihn', w: ['Sie nahmen ihn gefangen', 'Sie schickten ihn mit leeren Händen zurück', 'Sie machten ihn zum Knecht'], r: 'Matthäus 21,38–39', kw: 'töte' },
  { l: 4, q: 'Wer ging im Gleichnis vom barmherzigen Samariter am Überfallenen vorbei?', a: 'Ein Priester und ein Levit', w: ['Ein Pharisäer und ein Schriftgelehrter', 'Ein Zöllner und ein Soldat', 'Ein Hirte und ein Händler'], r: 'Lukas 10,31–32', kw: 'Levit' },

  { l: 5, q: 'Wie viel Geld gab der Samariter dem Wirt?', a: 'Zwei Groschen', w: ['Einen Groschen', 'Fünf Groschen', 'Zehn Groschen'], r: 'Lukas 10,35', kw: 'zwei Groschen' },
  { l: 5, q: 'Wie viel schuldete der Mitknecht dem unbarmherzigen Knecht?', a: '100 Groschen', w: ['10 Groschen', '1000 Groschen', '10.000 Zentner'], r: 'Matthäus 18,28', kw: 'hundert Groschen' },
  { l: 5, q: 'Welches Tier ließ der Vater für das Fest des heimgekehrten Sohnes schlachten?', a: 'Das gemästete Kalb', w: ['Ein Lamm', 'Eine Taube', 'Einen Widder'], r: 'Lukas 15,23', kw: 'Kalb' },
  { l: 5, q: 'Worum bat der reiche Mann Abraham in seiner Qual?', a: 'Lazarus solle seine Fingerspitze ins Wasser tauchen und seine Zunge kühlen', w: ['Er wolle noch einmal leben dürfen', 'Abraham solle ihm Brot schicken', 'Er wolle mit Lazarus tauschen'], r: 'Lukas 16,24', kw: 'Zunge' },
  { l: 5, q: 'Im Gleichnis vom großen Abendmahl: Wie viele Joch Ochsen hatte einer gekauft?', a: '5', w: ['2', '10', '12'], r: 'Lukas 14,19', kw: 'fünf Joch' },
])

export const koenige = make('koenige', [
  { l: 1, q: 'Wer war der erste König Israels?', a: 'Saul', w: ['David', 'Salomo', 'Samuel'], r: '1. Samuel 10,1; 11,15' },
  { l: 1, q: 'Welcher König bat Gott um ein weises Herz und wurde für seine Weisheit berühmt?', a: 'Salomo', w: ['David', 'Saul', 'Hiskia'], r: '1. Könige 3,9–12', kw: 'Salomo' },
  { l: 1, q: 'Welcher König war als Junge Schafhirte und spielte Harfe?', a: 'David', w: ['Saul', 'Salomo', 'Josia'], r: '1. Samuel 16,11.23' },
  { l: 1, q: 'Wer baute den ersten Tempel in Jerusalem?', a: 'Salomo', w: ['David', 'Saul', 'Hiskia'], r: '1. Könige 6,14' },
  { l: 1, q: 'Welcher König Israels war mit Isebel verheiratet?', a: 'Ahab', w: ['Jerobeam', 'Manasse', 'Saul'], r: '1. Könige 16,30–31' },

  { l: 2, q: 'Wer war die Mutter Salomos?', a: 'Batseba', w: ['Abigajil', 'Michal', 'Tamar'], r: '2. Samuel 12,24', kw: 'Seba' },
  { l: 2, q: 'Welcher König ließ Uria an die vorderste Front stellen, damit er fiel?', a: 'David', w: ['Saul', 'Ahab', 'Salomo'], r: '2. Samuel 11,14–15' },
  { l: 2, q: 'Welcher Sohn Davids rebellierte gegen ihn und blieb im Kampf in einer Eiche hängen?', a: 'Absalom', w: ['Amnon', 'Adonia', 'Salomo'], r: '2. Samuel 18,9' },
  { l: 2, q: 'Welcher Sohn Salomos verlor durch harte Worte zehn Stämme Israels?', a: 'Rehabeam', w: ['Absalom', 'Adonia', 'Jerobeam'], r: '1. Könige 12,13–20' },
  { l: 2, q: 'Welcher König musste eine Zeit lang Gras fressen wie ein Rind?', a: 'Nebukadnezar', w: ['Belsazar', 'Darius', 'Kyrus'], r: 'Daniel 4,30', kw: 'Gras' },

  { l: 3, q: 'Welcher König sah während eines Festmahls eine Hand an die Wand schreiben?', a: 'Belsazar', w: ['Nebukadnezar', 'Darius', 'Ahasveros'], r: 'Daniel 5,1–5' },
  { l: 3, q: 'Welcher persische König erlaubte den Juden die Rückkehr, um den Tempel zu bauen?', a: 'Kyrus (Kores)', w: ['Nebukadnezar', 'Belsazar', 'Pharao Necho'], r: 'Esra 1,1–3', kw: 'Kores|Kyrus' },
  { l: 3, q: 'Welcher König von Juda ließ sich das im Tempel gefundene Gesetzbuch vorlesen?', a: 'Josia', w: ['Joasch', 'Hiskia', 'Usija'], r: '2. Könige 22,1–11' },
  { l: 3, q: 'Welcher König wurde mit sieben Jahren König, nachdem er sechs Jahre im Tempel versteckt worden war?', a: 'Joasch (Joas)', w: ['Josia', 'Usija', 'Manasse'], r: '2. Könige 11,2–4; 12,1', kw: 'Joas' },
  { l: 3, q: 'Welchem kranken König schenkte Gott noch fünfzehn Lebensjahre?', a: 'Hiskia', w: ['Josia', 'Ahas', 'Manasse'], r: '2. Könige 20,1–6', kw: 'fünfzehn' },

  { l: 4, q: 'Welche Königin kam, um Salomo mit Rätseln zu prüfen?', a: 'Die Königin von Saba', w: ['Isebel', 'Ester', 'Michal'], r: '1. Könige 10,1', kw: 'Königin', n: 'Luther 1912: „Königin von Reicharabien“, Elberfelder: „Königin von Scheba“.' },
  { l: 4, q: 'Wer war der erste König des Nordreichs Israel nach der Reichsteilung?', a: 'Jerobeam', w: ['Rehabeam', 'Ahab', 'Omri'], r: '1. Könige 12,20' },
  { l: 4, q: 'Von welchem König hieß es, er fahre seinen Wagen, als wäre er von Sinnen?', a: 'Jehu', w: ['Ahab', 'Joram', 'Omri'], r: '2. Könige 9,20', kw: 'Jehu' },
  { l: 4, q: 'Welche Tochter Sauls wurde Davids Frau?', a: 'Michal', w: ['Merab', 'Abigajil', 'Batseba'], r: '1. Samuel 18,27', n: 'Merab war Saul zuerst versprochen, wurde aber einem anderen gegeben (1. Samuel 18,19).' },
  { l: 4, q: 'Welcher König ließ Daniel in die Löwengrube werfen?', a: 'Darius', w: ['Nebukadnezar', 'Belsazar', 'Kyrus'], r: 'Daniel 6,17', kw: 'Grube' },

  { l: 5, q: 'Welcher König regierte 55 Jahre in Jerusalem – länger als jeder andere König Judas?', a: 'Manasse', w: ['Usija', 'Josia', 'Hiskia'], r: '2. Könige 21,1', kw: 'fünfundfünfzig' },
  { l: 5, q: 'Welcher König kaufte den Berg Samaria und baute dort eine Stadt?', a: 'Omri', w: ['Ahab', 'Jerobeam', 'Jehu'], r: '1. Könige 16,24', kw: 'Samaria' },
  { l: 5, q: 'Wie hieß der Vater von König Saul?', a: 'Kisch', w: ['Isai', 'Abner', 'Jonatan'], r: '1. Samuel 9,1–2', kw: 'Kis$' },
  { l: 5, q: 'Welcher König wurde aussätzig, weil er im Tempel selbst räuchern wollte?', a: 'Usija', w: ['Hiskia', 'Ahas', 'Jotam'], r: '2. Chronik 26,16–19', kw: 'Usia' },
  { l: 5, q: 'Wer war König von Juda, als Nebukadnezar Jerusalem zerstörte?', a: 'Zedekia', w: ['Jojachin', 'Jojakim', 'Josia'], r: '2. Könige 25,1–2', kw: 'Zedekia' },
])
