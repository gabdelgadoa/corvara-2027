// Cuentos cortos (nivel básico-intermedio). s = frases [italiano, español].
// q = preguntas [pregunta, [opciones], índice correcto]. r = resumen modelo en italiano.
window.STORIES = [
{ id:'caffe', icon:'☕', it:'Il primo caffè', es:'El primer café', s:[
 ['Marco arriva a Roma alle otto di mattina.','Marco llega a Roma a las ocho de la mañana.'],
 ['È stanco e ha bisogno di un caffè.','Está cansado y necesita un café.'],
 ['Entra in un piccolo bar vicino alla stazione.','Entra en un pequeño bar cerca de la estación.'],
 ['Al banco ci sono molte persone che parlano e ridono.','En la barra hay muchas personas que hablan y ríen.'],
 ['Marco chiede un cappuccino e un cornetto alla crema.','Marco pide un capuchino y un croissant de crema.'],
 ['Il barista gli dice che prima deve pagare alla cassa.','El barista le dice que primero tiene que pagar en la caja.'],
 ['Marco paga tre euro e cinquanta e prende lo scontrino.','Marco paga tres euros con cincuenta y toma el recibo.'],
 ['Beve il cappuccino in piedi, come gli italiani.','Se toma el capuchino de pie, como los italianos.'],
 ['Adesso è pronto per visitare la città.','Ahora está listo para visitar la ciudad.'],
], q:[
 ['¿Dónde está el bar?',['Cerca de la estación','En el aeropuerto','Junto al Coliseo'],0],
 ['¿Qué tiene que hacer Marco antes de pedir?',['Sentarse en una mesa','Pagar en la caja','Mostrar el pasaporte'],1],
 ['¿Cómo se toma el capuchino?',['Sentado en la terraza','En el hotel','De pie en la barra'],2],
], r:'Marco arriva a Roma ed entra in un bar vicino alla stazione. Paga alla cassa e poi beve un cappuccino con un cornetto in piedi al banco.'},

{ id:'valigia', icon:'🧳', it:'La valigia perduta', es:'La maleta perdida', s:[
 ['Sofia atterra a Milano dopo un lungo viaggio.','Sofía aterriza en Milán después de un largo viaje.'],
 ['Aspetta la sua valigia per mezz\'ora, ma la valigia non arriva.','Espera su maleta media hora, pero la maleta no llega.'],
 ['Va all\'ufficio bagagli smarriti e spiega il problema.','Va a la oficina de equipaje perdido y explica el problema.'],
 ['L\'impiegata è gentile e le chiede di descrivere la valigia.','La empleada es amable y le pide que describa la maleta.'],
 ['«È rossa, grande, con un nastro verde», risponde Sofia.','«Es roja, grande, con una cinta verde», responde Sofía.'],
 ['L\'impiegata scrive l\'indirizzo dell\'hotel su un modulo.','La empleada escribe la dirección del hotel en un formulario.'],
 ['Il giorno dopo, la valigia arriva in hotel.','Al día siguiente, la maleta llega al hotel.'],
 ['Sofia è contentissima: dentro c\'è il suo vestito per la festa!','¡Sofía está feliz: adentro está su vestido para la fiesta!'],
], q:[
 ['¿De qué color es la maleta?',['Negra','Roja','Azul'],1],
 ['¿Qué escribe la empleada en el formulario?',['La dirección del hotel','El número del vuelo','El teléfono de Sofía'],0],
 ['¿Cuándo llega la maleta?',['Una semana después','Nunca','Al día siguiente'],2],
], r:'La valigia di Sofia non arriva a Milano. Lei va all\'ufficio bagagli smarriti, descrive la valigia rossa e il giorno dopo la riceve in hotel.'},

{ id:'treno', icon:'🚆', it:'Il treno in ritardo', es:'El tren retrasado', s:[
 ['Paolo e Lucia vogliono andare da Venezia a Verona in treno.','Paolo y Lucía quieren ir de Venecia a Verona en tren.'],
 ['Comprano due biglietti di andata e ritorno alla biglietteria.','Compran dos boletos de ida y vuelta en la taquilla.'],
 ['Sul tabellone leggono: «Ritardo quaranta minuti».','En el tablero leen: «Retraso de cuarenta minutos».'],
 ['Lucia è nervosa perché hanno una prenotazione per pranzo.','Lucía está nerviosa porque tienen una reserva para el almuerzo.'],
 ['Paolo telefona al ristorante e sposta la prenotazione all\'una e mezza.','Paolo llama al restaurante y cambia la reserva a la una y media.'],
 ['Intanto bevono uno spritz al bar della stazione.','Mientras tanto, se toman un spritz en el bar de la estación.'],
 ['Finalmente il treno arriva al binario due.','Finalmente el tren llega al andén dos.'],
 ['Prima di salire, convalidano i biglietti.','Antes de subir, validan los boletos.'],
], q:[
 ['¿Por qué Lucía está nerviosa?',['Perdieron los boletos','Tienen una reserva para almorzar','El tren va a Roma'],1],
 ['¿Qué hace Paolo?',['Llama al restaurante','Compra otro boleto','Toma un taxi'],0],
 ['¿Qué hacen antes de subir al tren?',['Compran comida','Cambian de andén','Validan los boletos'],2],
], r:'Il treno per Verona è in ritardo di quaranta minuti. Paolo sposta la prenotazione del ristorante, bevono uno spritz e poi convalidano i biglietti prima di salire.'},

{ id:'camera', icon:'🏔️', it:'Una camera con vista', es:'Una habitación con vista', s:[
 ['La famiglia García arriva in un piccolo hotel a Corvara.','La familia García llega a un pequeño hotel en Corvara.'],
 ['Alla reception, il signor García dice: «Abbiamo una prenotazione per tre notti».','En la recepción, el señor García dice: «Tenemos una reserva por tres noches».'],
 ['La receptionist dà loro le chiavi della camera ventuno.','La recepcionista les da las llaves de la habitación veintiuno.'],
 ['La camera è bella, ma fa molto freddo: il riscaldamento non funziona.','La habitación es bonita, pero hace mucho frío: la calefacción no funciona.'],
 ['Il signor García torna alla reception e spiega il problema.','El señor García vuelve a la recepción y explica el problema.'],
 ['La receptionist si scusa e offre un\'altra camera, con vista sulle montagne.','La recepcionista se disculpa y ofrece otra habitación, con vista a las montañas.'],
 ['La nuova camera è calda e dalla finestra si vedono le Dolomiti.','La nueva habitación es cálida y desde la ventana se ven los Dolomitas.'],
 ['I bambini sono felicissimi.','Los niños están felicísimos.'],
], q:[
 ['¿Cuántas noches se quedan?',['Una','Tres','Siete'],1],
 ['¿Cuál es el problema de la habitación?',['La calefacción no funciona','No hay wifi','Es muy pequeña'],0],
 ['¿Qué les ofrece la recepcionista?',['Un descuento','El desayuno gratis','Otra habitación con vista a las montañas'],2],
], r:'La famiglia García arriva in hotel a Corvara, ma nella camera il riscaldamento non funziona. La receptionist dà loro un\'altra camera, calda e con vista sulle Dolomiti.'},

{ id:'bologna', icon:'🍝', it:'Cena a Bologna', es:'Cena en Bolonia', s:[
 ['Anna e i suoi amici cenano in una trattoria di Bologna.','Ana y sus amigos cenan en una trattoria de Bolonia.'],
 ['Il cameriere porta il menù e consiglia le tagliatelle al ragù.','El mesero trae el menú y recomienda las tagliatelle al ragú.'],
 ['Come primo, tutti prendono le tagliatelle.','De primer plato, todos piden las tagliatelle.'],
 ['Anna non mangia carne, quindi chiede i tortellini con burro e salvia.','Ana no come carne, así que pide los tortellini con mantequilla y salvia.'],
 ['Da bere ordinano una bottiglia di vino rosso e acqua frizzante.','Para beber piden una botella de vino tinto y agua con gas.'],
 ['Alla fine chiedono il conto.','Al final piden la cuenta.'],
 ['Sul conto c\'è anche il coperto: due euro a persona.','En la cuenta también está el cubierto: dos euros por persona.'],
 ['Pagano con la carta e lasciano una piccola mancia.','Pagan con tarjeta y dejan una pequeña propina.'],
], q:[
 ['¿Qué recomienda el mesero?',['Pizza','Tagliatelle al ragú','Risotto'],1],
 ['¿Por qué Ana pide otra cosa?',['Es alérgica','No tiene hambre','No come carne'],2],
 ['¿Qué es el "coperto" en la cuenta?',['Un cargo de dos euros por persona','La propina obligatoria','El precio del vino'],0],
], r:'Anna e i suoi amici mangiano in una trattoria a Bologna. Gli amici prendono le tagliatelle al ragù, Anna i tortellini perché non mangia carne. Alla fine pagano il conto con il coperto.'},

{ id:'mercato', icon:'👜', it:'Al mercato di Firenze', es:'En el mercado de Florencia', s:[
 ['Giulia visita il mercato di San Lorenzo a Firenze.','Julia visita el mercado de San Lorenzo en Florencia.'],
 ['Vuole comprare una borsa di pelle per sua madre.','Quiere comprar un bolso de cuero para su mamá.'],
 ['Trova una borsa marrone molto bella e chiede: «Quanto costa?»','Encuentra un bolso café muy bonito y pregunta: «¿Cuánto cuesta?»'],
 ['Il venditore risponde: «Ottanta euro».','El vendedor responde: «Ochenta euros».'],
 ['«È troppo cara», dice Giulia. «Mi può fare uno sconto?»','«Es demasiado caro», dice Julia. «¿Me puede hacer un descuento?»'],
 ['Dopo qualche minuto, si mettono d\'accordo per sessanta euro.','Después de unos minutos, se ponen de acuerdo en sesenta euros.'],
 ['Giulia chiede di incartarla perché è un regalo.','Julia pide que lo envuelvan porque es un regalo.'],
 ['Poi compra un etto di prosciutto per il picnic.','Luego compra cien gramos de jamón para el picnic.'],
], q:[
 ['¿Para quién es el bolso?',['Para su mamá','Para ella','Para una amiga'],0],
 ['¿Cuánto paga al final?',['80 euros','40 euros','60 euros'],2],
 ['¿Qué compra después?',['Un helado','Jamón para el picnic','Flores'],1],
], r:'Al mercato di Firenze Giulia compra una borsa di pelle per sua madre. Chiede uno sconto e la paga sessanta euro invece di ottanta, poi compra un etto di prosciutto.'},

{ id:'venezia', icon:'🛶', it:'Perso a Venezia', es:'Perdido en Venecia', s:[
 ['Tommaso cammina per Venezia senza mappa.','Tomás camina por Venecia sin mapa.'],
 ['Le strade sono strette e tutte sembrano uguali.','Las calles son estrechas y todas parecen iguales.'],
 ['Dopo un\'ora capisce che si è perso.','Después de una hora se da cuenta de que se perdió.'],
 ['Ferma una signora e chiede: «Scusi, come si arriva a piazza San Marco?»','Detiene a una señora y le pregunta: «Disculpe, ¿cómo se llega a la plaza San Marcos?»'],
 ['La signora sorride: «Vada sempre dritto, attraversi il ponte e poi giri a destra».','La señora sonríe: «Siga todo recto, cruce el puente y luego gire a la derecha».'],
 ['«È lontano?», chiede Tommaso. «No, dieci minuti a piedi.»','«¿Está lejos?», pregunta Tomás. «No, diez minutos a pie.»'],
 ['Tommaso segue le indicazioni e arriva in piazza al tramonto.','Tomás sigue las indicaciones y llega a la plaza al atardecer.'],
 ['È il momento più bello della giornata.','Es el momento más bonito del día.'],
], q:[
 ['¿Por qué se perdió Tomás?',['Se le apagó el teléfono','No tiene mapa y las calles parecen iguales','Tomó el barco equivocado'],1],
 ['¿Qué tiene que cruzar?',['Un puente','Un parque','Una estación'],0],
 ['¿Cuándo llega a la plaza?',['En la mañana','A medianoche','Al atardecer'],2],
], r:'Tommaso si perde tra le strade di Venezia. Una signora gli spiega la strada per piazza San Marco e lui arriva in piazza al tramonto.'},

{ id:'piste', icon:'⛷️', it:'Una giornata sulle piste', es:'Un día en las pistas', s:[
 ['Elena e suo fratello noleggiano gli sci a Corvara.','Elena y su hermano alquilan esquís en Corvara.'],
 ['Comprano uno skipass giornaliero e prendono la seggiovia.','Compran un pase de un día y toman el telesilla.'],
 ['In cima fa molto freddo, ma il sole è bellissimo.','Arriba hace mucho frío, pero el sol está precioso.'],
 ['Sciano tutta la mattina su piste facili e medie.','Esquían toda la mañana en pistas fáciles e intermedias.'],
 ['A mezzogiorno si fermano in un rifugio.','Al mediodía paran en un refugio.'],
 ['Chiedono un tavolo in terrazza e ordinano canederli e uno strudel.','Piden una mesa en la terraza y ordenan canederli y un strudel.'],
 ['Il pomeriggio nevica, quindi tornano in paese presto.','En la tarde nieva, así que regresan temprano al pueblo.'],
 ['La sera sono stanchi ma felici.','En la noche están cansados pero felices.'],
], q:[
 ['¿Qué pase compran?',['De seis días','De un día','No compran pase'],1],
 ['¿Dónde almuerzan?',['En un refugio','En el hotel','En el telesilla'],0],
 ['¿Por qué regresan temprano?',['Cierran las pistas','Elena se lastimó','Porque nieva'],2],
], r:'Elena e suo fratello sciano a Corvara con uno skipass giornaliero. Pranzano in un rifugio con canederli e strudel e tornano presto perché nevica.'},

{ id:'farmacia', icon:'💊', it:'In farmacia', es:'En la farmacia', s:[
 ['Durante il viaggio, Luca ha mal di testa e un po\' di febbre.','Durante el viaje, Luca tiene dolor de cabeza y un poco de fiebre.'],
 ['Cerca una farmacia e la riconosce dalla croce verde.','Busca una farmacia y la reconoce por la cruz verde.'],
 ['Il farmacista gli chiede: «È allergico a qualche medicinale?»','El farmacéutico le pregunta: «¿Es alérgico a algún medicamento?»'],
 ['Luca risponde che è allergico alla penicillina.','Luca responde que es alérgico a la penicilina.'],
 ['Il farmacista gli dà delle compresse per il mal di testa.','El farmacéutico le da unas pastillas para el dolor de cabeza.'],
 ['«Una compressa ogni otto ore, dopo i pasti», spiega.','«Una pastilla cada ocho horas, después de las comidas», explica.'],
 ['Gli consiglia anche di bere molta acqua e di riposare.','También le aconseja beber mucha agua y descansar.'],
 ['Il giorno dopo Luca sta già meglio.','Al día siguiente Luca ya se siente mejor.'],
], q:[
 ['¿Cómo reconoce la farmacia?',['Por la cruz verde','Por un letrero rojo','Por la fila de gente'],0],
 ['¿Cada cuánto toma las pastillas?',['Una vez al día','Cada dos horas','Cada ocho horas'],2],
 ['¿Qué más le aconseja el farmacéutico?',['Ir al hospital','Beber agua y descansar','No comer'],1],
], r:'Luca ha mal di testa e febbre e va in farmacia. Il farmacista gli dà delle compresse, una ogni otto ore, e gli consiglia di bere acqua e riposare.'},

{ id:'aereo', icon:'🛫', it:'Il vicino di posto', es:'El vecino de asiento', s:[
 ['Sull\'aereo per Roma, Carla è seduta vicino a un signore anziano.','En el avión a Roma, Carla está sentada junto a un señor mayor.'],
 ['«Buongiorno», dice lui. «È la sua prima volta in Italia?»','«Buenos días», dice él. «¿Es su primera vez en Italia?»'],
 ['«Sì», risponde Carla, «ma non parlo bene l\'italiano.»','«Sí», responde Carla, «pero no hablo bien italiano.»'],
 ['«Non si preoccupi, parla benissimo!», dice il signore.','«¡No se preocupe, habla muy bien!», dice el señor.'],
 ['Si chiama Franco ed è di Napoli.','Se llama Franco y es de Nápoles.'],
 ['Le consiglia di provare la vera pizza napoletana.','Le recomienda probar la verdadera pizza napolitana.'],
 ['Quando l\'aereo atterra, Franco le scrive il nome di una pizzeria su un foglio.','Cuando el avión aterriza, Franco le escribe el nombre de una pizzería en una hoja.'],
 ['«Piacere di conoscerla, e buon viaggio!»','«¡Mucho gusto en conocerla, y buen viaje!»'],
], q:[
 ['¿De dónde es Franco?',['De Roma','De Milán','De Nápoles'],2],
 ['¿Qué le dice Franco sobre su italiano?',['Que habla muy bien','Que debe estudiar más','Que no le entiende'],0],
 ['¿Qué le escribe en una hoja?',['Su teléfono','El nombre de una pizzería','La dirección de un hotel'],1],
], r:'Sull\'aereo per Roma, Carla parla con Franco, un signore di Napoli. Lui le dice che parla bene l\'italiano e le scrive il nome di una pizzeria.'},
];
