// Tutti i contenuti dell'app. Nessuna dipendenza esterna: funziona offline.

const CASES = [
{
  id:1, difficulty:"facile",
  title:"Il biscotto rubato",
  scenario:"I biscotti al cioccolato lasciati a raffreddare sul tavolo della cucina sono spariti. In casa ci sono tre persone: Marco, Sara e Luca.",
  clues:[
    "Sul pavimento della cucina ci sono impronte di scarpe con la suola a righe, ancora fresche.",
    "Marco è in giardino da un'ora, con le scarpe da giardinaggio piene di terra: nessuna riga sulla suola.",
    "Sara indossa sempre le pantofole quando è in casa.",
    "Luca è l'unico ad avere le sneakers nuove, con la suola a righe."
  ],
  question:"Chi ha preso i biscotti?",
  options:["Marco","Sara","Luca","Il cane di famiglia"],
  correct:2,
  explanation:"Le impronte a righe corrispondono solo alle sneakers di Luca. Marco ha scarpe da giardinaggio senza disegno, Sara indossa pantofole: nessuno dei due può aver lasciato quel segno."
},
{
  id:2, difficulty:"facile",
  title:"La finestra rotta",
  scenario:"La grande vetrata del salotto è rotta. I frammenti di vetro si trovano tutti fuori, in giardino.",
  clues:[
    "Tutti i vetri sono sparsi in giardino, all'esterno della casa.",
    "Il bollettino meteo del giorno segnalava assenza totale di vento.",
    "Sul davanzale interno della finestra c'è un pallone da calcio."
  ],
  question:"Che cosa ha rotto la finestra?",
  options:["Il gatto di casa","Un pallone calciato da dentro casa","Una raffica di vento","Il vicino di casa"],
  correct:1,
  explanation:"Se i vetri sono finiti fuori, la rottura è avvenuta dall'interno verso l'esterno. Niente vento quel giorno, e il pallone trovato sul davanzale interno conferma che qualcuno ha calciato la palla in casa."
},
{
  id:3, difficulty:"facile",
  title:"Il gatto scomparso",
  scenario:"Il gatto Whiskers non si trova da questa mattina. La porta di casa è chiusa, ma la finestra della cantina è socchiusa.",
  clues:[
    "La ciotola del cibo è vuota, ma quella dell'acqua è piena come sempre: sembra passato poco tempo dall'ultimo pasto.",
    "La finestra della cantina è socchiusa, abbastanza larga da far passare un gatto.",
    "Dalla cantina si sente, ogni tanto, un lieve miagolio."
  ],
  question:"Dove si trova probabilmente Whiskers?",
  options:["È scappato in strada","È chiuso in cantina","È andato dal vicino","Dorme sotto il letto"],
  correct:1,
  explanation:"Il miagolio proveniente dalla cantina, insieme alla finestra socchiusa abbastanza larga per un gatto, indica che Whiskers è rimasto chiuso lì dentro."
},
{
  id:4, difficulty:"facile",
  title:"L'orologio fermo",
  scenario:"L'orologio a muro dello studio si è fermato alle 15:47. In un primo momento si pensa a un blackout.",
  clues:[
    "Tutte le altre luci e gli elettrodomestici della casa funzionano normalmente.",
    "L'orologio a muro funziona a batteria, non è collegato alla corrente elettrica.",
    "Sul retro dell'orologio c'è un'etichetta: la batteria andava sostituita tre settimane fa."
  ],
  question:"Perché si è fermato l'orologio?",
  options:["Per un blackout elettrico","Perché la batteria si è scaricata","Perché qualcuno lo ha fermato apposta","Perché è caduto dal muro"],
  correct:1,
  explanation:"Non essendoci stato alcun blackout (le altre luci funzionano) e non essendo l'orologio collegato alla corrente, l'unica spiegazione è la batteria scarica, già in scadenza da settimane."
},
{
  id:5, difficulty:"medio",
  title:"La cena poco digeribile",
  scenario:"Durante una cena tra amici, uno degli ospiti accusa un forte malessere di stomaco. Sono stati serviti tre piatti: risotto, insalata e tiramisù.",
  clues:[
    "Solo l'ospite che ha assaggiato il tiramisù si è sentito male.",
    "Gli altri commensali hanno mangiato il tiramisù senza alcun problema, tranne uno che è allergico alle uova crude e non lo ha nemmeno assaggiato.",
    "In cucina si trova una confezione di panna scaduta da una settimana, usata soltanto per preparare il tiramisù."
  ],
  question:"Qual è la causa più probabile del malessere?",
  options:["Il risotto","L'insalata","La panna scaduta usata nel tiramisù","Lo stress della serata"],
  correct:2,
  explanation:"Solo chi ha mangiato il tiramisù si è sentito male, e la panna usata proprio in quel dolce era scaduta da una settimana."
},
{
  id:6, difficulty:"medio",
  title:"Il furto in ufficio",
  scenario:"Una collana costosa, lasciata sulla scrivania della direttrice, sparisce durante la pausa pranzo, tra le 12:00 e le 13:00. Tre colleghi erano in ufficio in momenti diversi: Anna, Paolo e Giulia.",
  clues:[
    "Le telecamere del corridoio mostrano che la porta dell'ufficio è rimasta chiusa a chiave dalle 12:15 alle 12:40.",
    "Solo la direttrice e Giulia hanno una copia delle chiavi di quell'ufficio.",
    "Anna è uscita dall'ufficio alle 12:15, un attimo prima che la porta venisse chiusa a chiave.",
    "Paolo è arrivato davanti alla porta solo alle 12:30, quando era già chiusa a chiave: non è potuto entrare."
  ],
  question:"Chi ha avuto l'opportunità di rubare la collana?",
  options:["Anna","Paolo","Giulia","Nessuno dei tre"],
  correct:2,
  explanation:"Solo Giulia era presente nell'ufficio durante l'intervallo in cui la porta era chiusa a chiave, ed è l'unica (oltre alla direttrice) ad avere la chiave per accedervi in quel momento."
},
{
  id:7, difficulty:"medio",
  title:"La lettera anonima",
  scenario:"Arriva una lettera anonima con un messaggio sgradevole, scritta a mano. Tre colleghe, Marta, Sara e Chiara, vengono messe a confronto con dei campioni della loro calligrafia.",
  clues:[
    "Nella lettera, ogni lettera 'a' è scritta 'aperta', in un modo molto particolare.",
    "Solo nella calligrafia di Marta, tra i tre campioni, la 'a' viene scritta esattamente in quel modo.",
    "Sara è mancina e la sua scrittura è sempre inclinata verso sinistra: la lettera anonima è inclinata verso destra, come scrive chi usa la mano destra.",
    "Il timbro postale sulla busta corrisponde all'ufficio postale vicino alla sede dove lavora Marta."
  ],
  question:"Chi ha scritto, con ogni probabilità, la lettera anonima?",
  options:["Marta","Sara","Chiara","Non si può stabilire"],
  correct:0,
  explanation:"La 'a aperta' corrisponde solo alla calligrafia di Marta, l'inclinazione esclude Sara (mancina), e il timbro postale conferma la vicinanza di Marta a quell'ufficio."
},
{
  id:8, difficulty:"medio",
  title:"Il taxi sospetto",
  scenario:"Lo specchietto di un'auto parcheggiata viene trovato rotto. Un testimone ha visto un taxi passare tra le 22:00 e le 22:15. Tre taxi della stessa compagnia erano in zona quella sera: A, B e C.",
  clues:[
    "Il GPS del Taxi A mostra che è rimasto fermo a un semaforo lontano dalla via fino alle 22:20.",
    "Il registro corse del Taxi B mostra una corsa terminata alle 21:50, dopo la quale è rimasto libero in un parcheggio diverso.",
    "Il Taxi C non ha nessuna corsa registrata tra le 21:50 e le 22:20, e il suo GPS lo colloca esattamente in quella via alle 22:05."
  ],
  question:"Quale taxi ha più probabilmente causato il danno?",
  options:["Taxi A","Taxi B","Taxi C","Nessuno dei tre, è stato un pirata della strada"],
  correct:2,
  explanation:"Solo il Taxi C si trovava, secondo il GPS, esattamente in quella via nell'orario indicato dal testimone, mentre A e B hanno un alibi verificabile altrove."
},
{
  id:9, difficulty:"difficile",
  title:"Lo studio chiuso a chiave",
  scenario:"Il proprietario di una villa viene trovato privo di sensi nel suo studio dopo la cena, con la porta chiusa a chiave dall'interno. L'unica altra via d'accesso è una finestra al primo piano. In casa quella sera c'erano quattro ospiti: il Colonnello, la Dottoressa, la Cuoca e il Giardiniere.",
  clues:[
    "La finestra dello studio, al primo piano, è stata trovata socchiusa.",
    "Il giardiniere aveva appoggiato una scala proprio sotto quella finestra, per potare una pianta; la scala è poi stata trovata spostata altrove.",
    "La dottoressa era impegnata a curare un ospite con l'emicrania in un'altra stanza: quest'ultimo lo conferma.",
    "Il maggiordomo conferma che la cuoca non è mai uscita dalla cucina per tutta la sera.",
    "Il colonnello sostiene di essere stato in biblioteca, ma nessuno può confermarlo; la biblioteca, però, non è collegata né allo studio né al giardino."
  ],
  question:"Chi aveva l'opportunità concreta di raggiungere lo studio?",
  options:["Il Colonnello","La Dottoressa","La Cuoca","Il Giardiniere"],
  correct:3,
  explanation:"Il giardiniere è l'unico con un mezzo concreto (la scala) per raggiungere la finestra socchiusa al primo piano. La dottoressa e la cuoca hanno alibi confermati da altre persone; il colonnello non ha un percorso plausibile fino allo studio, pur non avendo un alibi confermato."
},
{
  id:10, difficulty:"difficile",
  title:"Il testamento contraffatto",
  scenario:"Il testamento del signor Rossi, datato 3 marzo, lascia tutto a un nipote mai menzionato prima. Tre persone potrebbero aver falsificato la firma: l'avvocato, la governante e il nipote stesso.",
  clues:[
    "La cartella clinica dell'ospedale conferma che il signor Rossi era ricoverato il 3 marzo, e non poteva firmare nulla di persona in uno studio notarile quel giorno.",
    "L'inchiostro della firma corrisponde esattamente al tipo di penna trovata nella borsa dell'avvocato.",
    "Altre lettere della governante mostrano che scrive sempre in stampatello: non sa scrivere in corsivo, e la firma è in corsivo.",
    "I biglietti aerei agli atti mostrano che il nipote vive all'estero e non ha mai messo piede in città quell'anno."
  ],
  question:"Chi ha, con ogni probabilità, falsificato la firma?",
  options:["L'avvocato","La governante","Il nipote","Nessuno: la firma è autentica"],
  correct:0,
  explanation:"Il signor Rossi non poteva firmare quel giorno (era ricoverato), la governante non sa scrivere in corsivo, e il nipote non era in città. Resta l'avvocato, la cui penna corrisponde esattamente all'inchiostro usato."
},
{
  id:11, difficulty:"difficile",
  title:"La cassaforte vuota",
  scenario:"La piccola cassaforte di un negozio viene trovata vuota una mattina, senza alcun segno di scasso sulla porta. Tre persone sono sospettate: il proprietario, l'addetto alle pulizie e un ex dipendente licenziato di recente.",
  clues:[
    "La cassaforte si apre solo con un codice numerico, cambiato una settimana prima e comunicato soltanto al proprietario e all'addetto alle pulizie.",
    "L'ex dipendente, licenziato prima del cambio codice, non può conoscere la nuova combinazione.",
    "Le registrazioni della compagnia ferroviaria e una foto geolocalizzata mostrano il proprietario fuori città quella notte.",
    "Il registro dell'allarme mostra che l'addetto alle pulizie è entrato nel negozio con le sue chiavi alle 23:40."
  ],
  question:"Chi ha aperto la cassaforte quella notte?",
  options:["Il proprietario","L'addetto alle pulizie","L'ex dipendente","Un ladro sconosciuto entrato dalla finestra"],
  correct:1,
  explanation:"Solo l'addetto alle pulizie conosceva il nuovo codice ed era fisicamente nel negozio quella notte, come conferma il registro dell'allarme; il proprietario era fuori città e l'ex dipendente non conosceva la combinazione aggiornata."
},
{
  id:12, difficulty:"difficile",
  title:"Il messaggio in codice",
  scenario:"Un testimone scomparso ha lasciato un biglietto con un messaggio cifrato e tre nomi. Decifrato con un cifrario di Cesare a scarto 3 (lo stesso usato nella sezione Cifrario di questa app), il messaggio recita: \"IL LADRO E IL CUSTODE\".",
  clues:[
    "Il custode dell'edificio è l'unica persona ad avere le chiavi di tutti gli uffici, senza eccezioni.",
    "Il taccuino del testimone scomparso contiene diversi appunti cifrati con lo stesso scarto 3, segno che conosceva bene quel sistema.",
    "Accanto agli altri due nomi presenti sul biglietto c'è una riga tracciata a penna, come per depistare chi avesse trovato il messaggio."
  ],
  question:"Chi indica il messaggio cifrato come colpevole?",
  options:["Il direttore","Il custode","La segretaria","Il messaggio non è decifrabile"],
  correct:1,
  explanation:"Una volta decifrato, il messaggio indica chiaramente il custode, l'unica persona con accesso a tutti gli uffici; gli altri due nomi sul biglietto sono depistaggi, cancellati con una riga."
}
];

const TEXTS = [
{
  id:1, title:"My Family",
  passage:"My name is Anna. I live with my mother, my father and my little brother, Tom. My mother is a teacher and my father works in a hospital. Tom is five years old and he loves dinosaurs. We have a small dog called Buddy. Every Sunday, we go to the park together and Buddy runs after the ball. In the evening, we eat pizza and watch a film. I love my family very much.",
  questions:[
    {q:"How many people are in Anna's family (not counting the dog)?", options:["Three","Four","Five"], correct:1, exp:"Anna, her mother, her father and Tom: four people."},
    {q:"What does Tom love?", options:["Cats","Dinosaurs","Football"], correct:1, exp:"The text says Tom is five and loves dinosaurs."},
    {q:"What do they do every Sunday?", options:["Go to the park","Go to school","Go shopping"], correct:0, exp:"\"Every Sunday, we go to the park together.\""}
  ]
},
{
  id:2, title:"A Day at the Beach",
  passage:"Last Saturday, Marco and his friends went to the beach. The sun was shining and the sea was warm. They played volleyball on the sand and then they swam in the sea. At lunchtime, they ate sandwiches under a big umbrella. In the afternoon, Marco found a small crab near the rocks. Everyone was tired but happy when they went home in the evening.",
  questions:[
    {q:"What was the weather like?", options:["Rainy","Sunny","Cold"], correct:1, exp:"\"The sun was shining.\""},
    {q:"What did they eat for lunch?", options:["Pizza","Sandwiches","Fish"], correct:1, exp:"\"They ate sandwiches under a big umbrella.\""},
    {q:"What did Marco find?", options:["A shell","A crab","A fish"], correct:1, exp:"\"Marco found a small crab near the rocks.\""}
  ]
},
{
  id:3, title:"The Zoo",
  passage:"Yesterday, Sara visited the zoo with her class. First, they saw the lions sleeping in the sun. Then they walked to the monkey area, where the monkeys were jumping and playing. Sara's favourite animal was the giraffe because it was very tall. At two o'clock, they watched the penguins eat fish. Sara took many photos and bought a small elephant toy in the shop before leaving.",
  questions:[
    {q:"What were the lions doing?", options:["Eating","Sleeping","Running"], correct:1, exp:"\"They saw the lions sleeping in the sun.\""},
    {q:"What was Sara's favourite animal?", options:["Monkey","Penguin","Giraffe"], correct:2, exp:"\"Sara's favourite animal was the giraffe.\""},
    {q:"What did Sara buy?", options:["A book","An elephant toy","A t-shirt"], correct:1, exp:"\"She bought a small elephant toy in the shop.\""}
  ]
},
{
  id:4, title:"Cooking Pasta",
  passage:"Cooking pasta is easy. First, put water in a big pot and add a little salt. Wait until the water boils. Then put the pasta in the pot and cook it for about ten minutes. While the pasta cooks, you can make a simple tomato sauce with tomatoes, oil and basil. When the pasta is ready, take it out of the water and mix it with the sauce. Add some cheese on top and enjoy your meal!",
  questions:[
    {q:"What do you add to the water first?", options:["Oil","Salt","Sugar"], correct:1, exp:"\"Add a little salt.\""},
    {q:"How long does the pasta cook?", options:["About ten minutes","One hour","Two minutes"], correct:0, exp:"\"Cook it for about ten minutes.\""},
    {q:"What is in the sauce?", options:["Tomatoes, oil and basil","Meat and cheese","Only water"], correct:0, exp:"\"A simple tomato sauce with tomatoes, oil and basil.\""}
  ]
},
{
  id:5, title:"A Trip to London",
  passage:"Last summer, Giulia went to London with her parents. They visited Big Ben and took a ride on the London Eye, a very big wheel with a beautiful view of the city. They also went to a museum full of dinosaur bones. In the evening, they ate fish and chips in a small restaurant near the river. Giulia liked London very much and she wants to go back next year with her friends.",
  questions:[
    {q:"What is the London Eye?", options:["A museum","A big wheel","A park"], correct:1, exp:"\"The London Eye, a very big wheel with a beautiful view.\""},
    {q:"What did they see at the museum?", options:["Paintings","Dinosaur bones","Cars"], correct:1, exp:"\"A museum full of dinosaur bones.\""},
    {q:"What did they eat in the evening?", options:["Pizza","Fish and chips","Pasta"], correct:1, exp:"\"They ate fish and chips in a small restaurant.\""}
  ]
},
{
  id:6, title:"My Favourite Season",
  passage:"My favourite season is autumn. I like autumn because the leaves change colour from green to orange and red. The weather is not too hot and not too cold, so it is perfect for long walks. In autumn, my family often goes to the countryside to collect chestnuts. We roast them at home and eat them warm. I also like wearing my new jacket and my favourite scarf when autumn arrives.",
  questions:[
    {q:"Why does the writer like autumn?", options:["It is very hot","The leaves change colour and the weather is nice","It snows a lot"], correct:1, exp:"The leaves change colour and the weather is perfect for walks."},
    {q:"What do they collect in the countryside?", options:["Flowers","Chestnuts","Apples"], correct:1, exp:"\"We go to the countryside to collect chestnuts.\""},
    {q:"What does the writer like wearing?", options:["A swimsuit","A jacket and a scarf","Sandals"], correct:1, exp:"\"My new jacket and my favourite scarf.\""}
  ]
},
{
  id:7, title:"The New Puppy",
  passage:"Last month, Luca's family got a new puppy called Max. Max is small and brown, with big black eyes. At first, Max was afraid of the stairs, but now he runs up and down all day. Luca takes Max for a walk every morning before school. In the evening, Max likes to sleep next to Luca's bed. Luca's sister wanted to call the puppy \"Rocky\", but in the end everyone chose the name Max together.",
  questions:[
    {q:"What colour is Max?", options:["Black and white","Brown","Grey"], correct:1, exp:"\"Max is small and brown.\""},
    {q:"What was Max afraid of at first?", options:["Cars","The stairs","Other dogs"], correct:1, exp:"\"At first, Max was afraid of the stairs.\""},
    {q:"What name did Luca's sister want?", options:["Max","Rocky","Buddy"], correct:1, exp:"\"Luca's sister wanted to call the puppy Rocky.\""}
  ]
},
{
  id:8, title:"Weekend Plans",
  passage:"This weekend, Elena is going to visit her grandparents in the countryside. On Saturday morning, she will help her grandmother in the garden, planting flowers and watering the plants. In the afternoon, her grandfather is going to teach her how to make bread. On Sunday, the whole family will have a big lunch together outside, if the weather is good. Elena is very excited because she does not see her grandparents very often.",
  questions:[
    {q:"What will Elena do on Saturday morning?", options:["Watch television","Help in the garden","Go shopping"], correct:1, exp:"\"She will help her grandmother in the garden.\""},
    {q:"What will her grandfather teach her?", options:["How to cook pasta","How to make bread","How to paint"], correct:1, exp:"\"Her grandfather is going to teach her how to make bread.\""},
    {q:"Why is Elena excited?", options:["Because she loves the countryside food","Because she doesn't often see her grandparents","Because she will get a gift"], correct:1, exp:"\"She does not see her grandparents very often.\""}
  ]
}
];

// Ogni sudoku ha una griglia di partenza (0 = casella vuota) e la soluzione completa.
const SUDOKUS = [
{
  id:1, difficulty:"facile",
  puzzle:[[5,3,0,6,0,0,9,0,2],[0,0,0,1,9,5,3,0,8],[0,0,8,0,0,0,5,0,7],[8,5,0,0,6,1,4,2,0],[0,2,0,0,0,3,0,9,0],[0,1,0,9,2,0,8,0,6],[9,6,0,5,0,0,2,0,4],[2,8,7,4,0,0,0,0,0],[3,4,5,2,0,0,0,0,0]],
  solution:[[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]]
},
{
  id:2, difficulty:"medio",
  puzzle:[[0,8,0,0,6,0,0,4,0],[0,6,7,0,0,9,8,0,0],[0,0,1,8,0,7,9,0,0],[1,0,2,0,0,4,5,7,8],[0,0,0,1,0,0,0,0,0],[0,4,8,0,0,5,0,0,0],[0,3,4,0,0,0,0,1,0],[0,1,6,0,0,0,0,8,9],[8,5,0,0,0,0,4,6,0]],
  solution:[[9,8,5,3,6,1,2,4,7],[3,6,7,4,2,9,8,5,1],[4,2,1,8,5,7,9,3,6],[1,9,2,6,3,4,5,7,8],[5,7,3,1,9,8,6,2,4],[6,4,8,2,7,5,1,9,3],[2,3,4,9,8,6,7,1,5],[7,1,6,5,4,2,3,8,9],[8,5,9,7,1,3,4,6,2]]
},
{
  id:3, difficulty:"difficile",
  puzzle:[[1,6,0,0,0,0,0,0,3],[4,0,0,0,0,0,0,7,0],[0,9,0,0,0,0,1,0,0],[0,0,9,5,0,0,7,0,0],[0,0,0,0,1,0,5,0,0],[0,0,6,0,0,7,0,0,0],[0,4,0,0,0,5,3,0,0],[0,0,0,0,8,9,4,6,1],[0,0,1,3,2,0,8,5,0]],
  solution:[[1,6,7,4,5,2,9,8,3],[4,5,3,8,9,1,6,7,2],[8,9,2,6,7,3,1,4,5],[2,1,9,5,4,8,7,3,6],[7,3,4,2,1,6,5,9,8],[5,8,6,9,3,7,2,1,4],[9,4,8,1,6,5,3,2,7],[3,2,5,7,8,9,4,6,1],[6,7,1,3,2,4,8,5,9]]
}
];

// Cruciverba a tema investigativo. Griglia 10x10 (righe 0-9, colonne 0-9).
// Ogni cella riempita è elencata in FILLED con lettera e, se è inizio di una parola, un numero.
const CROSSWORD = {
  rows:10, cols:10,
  filled:[
    {r:0,c:2,letter:"C",num:1},{r:0,c:3,letter:"A",num:2},{r:0,c:4,letter:"S"},{r:0,c:5,letter:"O"},
    {r:1,c:3,letter:"L"},
    {r:1,c:6,letter:"M",num:3},
    {r:2,c:0,letter:"I",num:4},{r:2,c:1,letter:"N"},{r:2,c:2,letter:"D"},{r:2,c:3,letter:"I"},{r:2,c:4,letter:"Z"},{r:2,c:5,letter:"I"},{r:2,c:6,letter:"O"},
    {r:3,c:0,letter:"M"},{r:3,c:3,letter:"B"},{r:3,c:6,letter:"V"},
    {r:4,c:0,letter:"P"},{r:4,c:3,letter:"I"},{r:4,c:5,letter:"L",num:5},{r:4,c:6,letter:"E"},{r:4,c:7,letter:"N"},{r:4,c:8,letter:"T"},{r:4,c:9,letter:"E"},
    {r:5,c:0,letter:"R"},{r:5,c:6,letter:"N"},
    {r:6,c:0,letter:"O",num:6},{r:6,c:1,letter:"M"},{r:6,c:2,letter:"B"},{r:6,c:3,letter:"R"},{r:6,c:4,letter:"A"},{r:6,c:6,letter:"T"},
    {r:7,c:0,letter:"N"},{r:7,c:6,letter:"E"},
    {r:8,c:0,letter:"T"},
    {r:9,c:0,letter:"A"}
  ],
  clues:[
    {num:1, dir:"across", text:"Ciò che l'investigatore deve risolvere", answer:"CASO"},
    {num:2, dir:"down", text:"Prova che qualcuno non poteva trovarsi sulla scena del crimine", answer:"ALIBI"},
    {num:3, dir:"down", text:"La ragione che spinge a commettere un reato", answer:"MOVENTE"},
    {num:4, dir:"across", text:"Traccia che aiuta a risolvere il mistero", answer:"INDIZIO"},
    {num:4, dir:"down", text:"Segno lasciato da un dito o da una scarpa sulla scena", answer:"IMPRONTA"},
    {num:5, dir:"across", text:"Strumento d'ingrandimento tipico di Sherlock Holmes", answer:"LENTE"},
    {num:6, dir:"across", text:"Vi si nasconde chi non vuole farsi vedere", answer:"OMBRA"}
  ]
};

const CIPHERS = [
  { id:1, plain:"IL CASTELLO E VUOTO", shift:3, hint:"Uno scarto piccolo, il più classico dei cifrari di Cesare." },
  { id:2, plain:"CERCA LA CHIAVE SOTTO IL TAPPETO", shift:7, hint:"Il numero dei nani di una nota fiaba." },
  { id:3, plain:"IL COLPEVOLE HA GLI OCCHI VERDI", shift:13, hint:"Esattamente a metà dell'alfabeto: il cifrario si decifra da solo, applicato due volte." },
  { id:4, plain:"INCONTRIAMOCI ALLE UNDICI IN BIBLIOTECA", shift:19, hint:"Uno scarto grande: prova a ruotare quasi fino in fondo." }
];
