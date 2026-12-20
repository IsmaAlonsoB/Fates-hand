const CARDS = [
  {
    "slug": "paladin",
    "name": "The Paladin",
    "alignment": "LG",
    "meaning": "Invita a defender tus principios y mantener el rumbo aunque hacerlo tenga un coste. En una posición desfavorable, la firmeza puede convertirse en temeridad.",
    "image": "paladin.jpg",
    "category": "strength"
  },
  {
    "slug": "keep",
    "name": "The Keep",
    "alignment": "NG",
    "meaning": "Habla de la fuerza serena que permite adaptarse y resistir bajo presión. En una posición desfavorable, advierte de una tentación o de una fuerza difícil de resistir.",
    "image": "keep.jpg",
    "category": "strength"
  },
  {
    "slug": "bigsky",
    "name": "The Big Sky",
    "alignment": "CG",
    "meaning": "Anuncia una liberación o un cambio decisivo que rompe viejas ataduras. En una posición desfavorable, conviene comprobar que la nueva situación no imponga ataduras peores.",
    "image": "bigsky.jpg",
    "category": "strength"
  },
  {
    "slug": "forge",
    "name": "The Forge",
    "alignment": "LN",
    "meaning": "Ante una prueba peligrosa, reunir capacidades distintas puede marcar la diferencia. La presión que fortalece a algunas personas puede desbordar a otras.",
    "image": "forge.jpg",
    "category": "strength"
  },
  {
    "slug": "bear",
    "name": "The Bear",
    "alignment": "N",
    "meaning": "Señala una fuerza bruta difícil de dominar. Recurrir a ella puede ser necesario, pero sus consecuencias pueden ser graves.",
    "image": "bear.jpg",
    "category": "strength"
  },
  {
    "slug": "uprising",
    "name": "The Uprising",
    "alignment": "CN",
    "meaning": "Una fuerza que te supera toma el control de la situación. La caída de quien manda puede ser una señal de ese cambio.",
    "image": "uprising.jpg",
    "category": "strength"
  },
  {
    "slug": "fiend",
    "name": "The Fiend",
    "alignment": "LE",
    "meaning": "Advierte de una calamidad o de una presencia astuta y peligrosa para la comunidad. En una posición desfavorable, puede anunciar que se evitará la desgracia.",
    "image": "fiend.jpg",
    "category": "strength"
  },
  {
    "slug": "beating",
    "name": "The Beating",
    "alignment": "NE",
    "meaning": "Refleja una presión constante que agota tanto el cuerpo como la mente. En una posición desfavorable, la adversidad puede revelar una fortaleza desconocida.",
    "image": "beating.jpg",
    "category": "strength"
  },
  {
    "slug": "cyclone",
    "name": "The Cyclone",
    "alignment": "CE",
    "meaning": "Advierte de una destrucción provocada, como una guerra o un incendio intencionado. En una posición desfavorable, tras la prueba puede llegar la renovación.",
    "image": "cyclone.jpg",
    "category": "strength"
  },
  {
    "slug": "hiddentruth",
    "name": "The Hidden Truth",
    "alignment": "LG",
    "meaning": "Invita a mirar más allá de lo evidente para descubrir un secreto, una verdad o algo que estaba oculto. En una posición desfavorable, la revelación puede perjudicarte.",
    "image": "hiddentruth.jpg",
    "category": "intelligence"
  },
  {
    "slug": "wanderer",
    "name": "The Wanderer",
    "alignment": "NG",
    "meaning": "Señala la capacidad de reconocer el valor de lo que otros descartan. En una posición desfavorable, advierte de que puedes perder de vista lo que de verdad importa.",
    "image": "wanderer.jpg",
    "category": "intelligence"
  },
  {
    "slug": "joke",
    "name": "The Joke",
    "alignment": "CG",
    "meaning": "El ingenio y el humor pueden abrir paso ante un obstáculo que la fuerza no resolvería. En una posición desfavorable, la burla puede volverse contra ti.",
    "image": "joke.jpg",
    "category": "intelligence"
  },
  {
    "slug": "inquisitor",
    "name": "The Inquisitor",
    "alignment": "LN",
    "meaning": "Hay una verdad firme que ningún engaño puede alterar. Empeñarse en combatirla puede agravar la situación.",
    "image": "inquisitor.jpg",
    "category": "intelligence"
  },
  {
    "slug": "foreigntrader",
    "name": "The Foreign Trader",
    "alignment": "N",
    "meaning": "La información es una moneda de cambio. El acuerdo se cumplirá, aunque sus consecuencias pueden sorprender a quien desconozca lo que implica.",
    "image": "foreigntrader.jpg",
    "category": "intelligence"
  },
  {
    "slug": "vision",
    "name": "The Vision",
    "alignment": "CN",
    "meaning": "Apunta a un conocimiento arcano que puede llegar en palabras enigmáticas o de manos de alguien insólito. La genialidad y el delirio pueden parecerse.",
    "image": "vision.jpg",
    "category": "intelligence"
  },
  {
    "slug": "rakshasa",
    "name": "The Rakshasa",
    "alignment": "LE",
    "meaning": "Advierte de una influencia que somete la voluntad o el pensamiento. En una posición desfavorable, un dato nuevo puede ayudarte a romper ese dominio.",
    "image": "rakshasa.jpg",
    "category": "intelligence"
  },
  {
    "slug": "idiot",
    "name": "The Idiot",
    "alignment": "NE",
    "meaning": "La codicia y la ingenuidad pueden dejarte expuesto al soborno, al chantaje o a peligros mayores. En una posición desfavorable, la torpeza puede ser fingida para ocultar un talento.",
    "image": "idiot.jpg",
    "category": "intelligence"
  },
  {
    "slug": "snakebite",
    "name": "The Snakebite",
    "alignment": "CE",
    "meaning": "Advierte de una influencia que enfrenta a los amigos, sofoca las ideas o socava la libertad. En una posición desfavorable, sugiere un descubrimiento, un cambio de perspectiva o una nueva amistad.",
    "image": "snakebite.jpg",
    "category": "intelligence"
  },
  {
    "slug": "trumpet",
    "name": "The Trumpet",
    "alignment": "LG",
    "meaning": "Llama a intervenir con decisión cuando hay mucho en juego. En una posición desfavorable, actuar por motivos turbios puede causar daño y debilitar tu posición.",
    "image": "trumpet.jpg",
    "category": "constitution"
  },
  {
    "slug": "survivor",
    "name": "The Survivor",
    "alignment": "NG",
    "meaning": "Tras una dura prueba, algo que dabas por perdido puede regresar o dar paso a un renacimiento. En una posición desfavorable, puede anunciar una pérdida profunda o malas noticias.",
    "image": "survivor.jpg",
    "category": "constitution"
  },
  {
    "slug": "desert",
    "name": "The Desert",
    "alignment": "CG",
    "meaning": "La travesía exige ayuda y puede llevarte lejos si la encuentras. Ante una enfermedad, esa ayuda podría venir de alguien con conocimientos de curación. En una posición desfavorable, el apoyo puede faltar.",
    "image": "desert.jpg",
    "category": "constitution"
  },
  {
    "slug": "brassdwarf",
    "name": "The Brass Dwarf",
    "alignment": "LN",
    "meaning": "Sugiere que podrás resistir un peligro que afecta a quienes te rodean. También puede indicar que el infortunio de una persona librará a otras de un daño mayor.",
    "image": "brassdwarf.jpg",
    "category": "constitution"
  },
  {
    "slug": "teamster",
    "name": "The Teamster",
    "alignment": "N",
    "meaning": "Un impulso externo te empuja a seguir cuando apenas quedan fuerzas. Puede ayudarte o perjudicarte, pero tendrá peso en lo que ocurra.",
    "image": "teamster.jpg",
    "category": "constitution"
  },
  {
    "slug": "mountainman",
    "name": "The Mountain Man",
    "alignment": "CN",
    "meaning": "Anuncia una fuerza fuera de tu control, desde una autoridad hasta un fenómeno natural. Ceder puede ser prudente cuando lo principal es salir adelante.",
    "image": "mountainman.jpg",
    "category": "constitution"
  },
  {
    "slug": "tangledbriar",
    "name": "The Tangled Briar",
    "alignment": "LE",
    "meaning": "Una persona o un objeto ligado a una injusticia antigua vuelve a influir en el presente. En una posición desfavorable, ese pasado doloroso también puede abrir una posibilidad de futuro.",
    "image": "tangledbriar.jpg",
    "category": "constitution"
  },
  {
    "slug": "sickness",
    "name": "The Sickness",
    "alignment": "NE",
    "meaning": "Advierte de enfermedad, escasez o corrupción que puede extenderse a una comunidad. En una posición desfavorable, puede señalar buena salud o la ocasión de frenar el daño.",
    "image": "sickness.jpg",
    "category": "constitution"
  },
  {
    "slug": "waxworks",
    "name": "The Waxworks",
    "alignment": "CE",
    "meaning": "Habla de parálisis, encierro o impotencia a pesar de las ganas de actuar. En una posición desfavorable, un impulso de energía en el momento justo puede cambiarlo todo.",
    "image": "waxworks.jpg",
    "category": "constitution"
  },
  {
    "slug": "wingedserpent",
    "name": "The Winged Serpent",
    "alignment": "LG",
    "meaning": "El conocimiento y la prudencia ayudan a reconocer el momento de actuar. En una posición desfavorable, puedes dejar pasar la oportunidad o precipitarte.",
    "image": "wingedserpent.jpg",
    "category": "wisdom"
  },
  {
    "slug": "midwife",
    "name": "The Midwife",
    "alignment": "NG",
    "meaning": "Alguien facilita la llegada de una vida, una noticia o una posibilidad, y sabe reconocer su importancia. En una posición desfavorable, lo que llega puede causar disgusto.",
    "image": "midwife.jpg",
    "category": "wisdom"
  },
  {
    "slug": "publican",
    "name": "The Publican",
    "alignment": "CG",
    "meaning": "Ofrece camaradería, refugio y una pista valiosa de quien menos esperabas. En una posición desfavorable, el refugio puede faltar o la información resultar falsa.",
    "image": "publican.jpg",
    "category": "wisdom"
  },
  {
    "slug": "queenmother",
    "name": "The Queen Mother",
    "alignment": "LN",
    "meaning": "El conocimiento está en manos de alguien que espera reconocimiento y cuenta con quienes tienen menos poder. Puede ser momento de integrarte en una comunidad o de aprender de quien sabe más.",
    "image": "queenmother.jpg",
    "category": "wisdom"
  },
  {
    "slug": "owl",
    "name": "The Owl",
    "alignment": "N",
    "meaning": "La naturaleza impone decisiones duras que pueden fortalecer al conjunto a costa de un individuo. La misma sabiduría que sostiene el equilibrio permite deshacerlo.",
    "image": "owl.jpg",
    "category": "wisdom"
  },
  {
    "slug": "carnival",
    "name": "The Carnival",
    "alignment": "CN",
    "meaning": "Las ilusiones pueden potenciar la magia o alimentar ambiciones poco realistas. Conviene pensar qué parte del plan depende de algo imprevisible.",
    "image": "carnival.jpg",
    "category": "wisdom"
  },
  {
    "slug": "eclipse",
    "name": "The Eclipse",
    "alignment": "LE",
    "meaning": "La duda puede hacerte perder el rumbo, la fe o la confianza en tus capacidades. En una posición desfavorable, puede salir a la luz un talento inesperado o un lugar oculto.",
    "image": "eclipse.jpg",
    "category": "wisdom"
  },
  {
    "slug": "mutehag",
    "name": "The Mute Hag",
    "alignment": "NE",
    "meaning": "Advierte de pactos y secretos capaces de dividir a una familia o de hacerte perder la voz en un momento decisivo. En una posición desfavorable, anuncia lealtad firme y claridad al hablar.",
    "image": "mutehag.jpg",
    "category": "wisdom"
  },
  {
    "slug": "lost",
    "name": "The Lost",
    "alignment": "CE",
    "meaning": "Refleja el vacío de perder tus referencias o tu sentido de identidad. En una posición desfavorable, puedes encontrar lucidez en medio de la confusión.",
    "image": "lost.jpg",
    "category": "wisdom"
  },
  {
    "slug": "dance",
    "name": "The Dance",
    "alignment": "LG",
    "meaning": "El equilibrio colectivo depende de que cada cual entienda su papel. En una posición desfavorable, seguir el ritmo del grupo puede favorecer intereses ajenos al bien común.",
    "image": "dance.jpg",
    "category": "dexterity"
  },
  {
    "slug": "cricket",
    "name": "The Cricket",
    "alignment": "NG",
    "meaning": "Anuncia un avance rápido, a menudo un viaje con una recompensa al final. En una posición desfavorable, el trayecto puede complicarse y perderse algo valioso.",
    "image": "cricket.jpg",
    "category": "dexterity"
  },
  {
    "slug": "juggler",
    "name": "The Juggler",
    "alignment": "CG",
    "meaning": "Quien juega con el destino ajeno puede lograr su objetivo mientras mantenga el control. En una posición desfavorable, un descuido puede arrastrar a quienes dependen de él.",
    "image": "juggler.jpg",
    "category": "dexterity"
  },
  {
    "slug": "locksmith",
    "name": "The Locksmith",
    "alignment": "LN",
    "meaning": "Recibes una herramienta para acceder a un lugar, una pista o un tesoro. Puede ser un objeto antiguo o mágico, y descubrir cómo usarlo forma parte de la tarea.",
    "image": "locksmith.jpg",
    "category": "dexterity"
  },
  {
    "slug": "peacock",
    "name": "The Peacock",
    "alignment": "N",
    "meaning": "Anticipa un cambio repentino de actitud o de costumbres. Aferrarte a una belleza que solo se conserva inmóvil puede impedirte aceptar el paso del tiempo.",
    "image": "peacock.jpg",
    "category": "dexterity"
  },
  {
    "slug": "rabbitprince",
    "name": "The Rabbit Prince",
    "alignment": "CN",
    "meaning": "En combate, incluso la destreza y el valor pueden ceder ante el azar. La carta también puede aludir a alguien joven de una familia poderosa.",
    "image": "rabbitprince.jpg",
    "category": "dexterity"
  },
  {
    "slug": "avalanche",
    "name": "The Avalanche",
    "alignment": "LE",
    "meaning": "Advierte de una catástrofe física o de un grupo arrastrado por el pánico. En una posición desfavorable, el desastre puede evitarse, aunque deje consecuencias.",
    "image": "avalanche.jpg",
    "category": "dexterity"
  },
  {
    "slug": "crows",
    "name": "The Crows",
    "alignment": "NE",
    "meaning": "Señala la pérdida violenta de algo querido, por robo, muerte u otro golpe repentino. En una posición desfavorable, el daño puede evitarse o el robo responder a una causa justa.",
    "image": "crows.jpg",
    "category": "dexterity"
  },
  {
    "slug": "demonslantern",
    "name": "The Demon's Lantern",
    "alignment": "CE",
    "meaning": "Advierte de trampas y señuelos que te llevan a un callejón sin salida. En una posición desfavorable, una oportunidad o una guía puede aparecer justo a tiempo.",
    "image": "demonslantern.jpg",
    "category": "dexterity"
  },
  {
    "slug": "emptythrone",
    "name": "The Empty Throne",
    "alignment": "LG",
    "meaning": "La ausencia pesa, pero las enseñanzas de quienes se fueron aún pueden orientarte. También puede llegar información de una fuente lejana o antigua. En una posición desfavorable, queda algo del pasado por resolver.",
    "image": "emptythrone.jpg",
    "category": "charisma"
  },
  {
    "slug": "theater",
    "name": "The Theater",
    "alignment": "NG",
    "meaning": "Anuncia una profecía cuyo curso queda fuera del control de quien la contempla. Su importancia puede entenderse tarde. En una posición desfavorable, la profecía puede ser una puesta en escena.",
    "image": "theater.jpg",
    "category": "charisma"
  },
  {
    "slug": "unicorn",
    "name": "The Unicorn",
    "alignment": "CG",
    "meaning": "Sugiere que recibirás con generosidad lo que buscas. En una posición desfavorable, advierte de una traición, un envenenamiento o una amistad fingida.",
    "image": "unicorn.jpg",
    "category": "charisma"
  },
  {
    "slug": "marriage",
    "name": "The Marriage",
    "alignment": "LN",
    "meaning": "Una unión entre personas, ideas o comunidades trae un cambio duradero. Puede dar fuerza a ambas partes o unir de forma dañina aquello que resultaba incompatible.",
    "image": "marriage.jpg",
    "category": "charisma"
  },
  {
    "slug": "twin",
    "name": "The Twin",
    "alignment": "N",
    "meaning": "Señala una identidad dividida, una decisión difícil o lealtades enfrentadas. También invita a considerar si toda la tirada admite un sentido oculto o inverso.",
    "image": "twin.jpg",
    "category": "charisma"
  },
  {
    "slug": "courtesan",
    "name": "The Courtesan",
    "alignment": "CN",
    "meaning": "En una negociación delicada, las formas sociales pueden determinar el resultado. La carta también puede señalar a una mujer influyente cuya reacción depende de cómo la traten.",
    "image": "courtesan.jpg",
    "category": "charisma"
  },
  {
    "slug": "tyrant",
    "name": "The Tyrant",
    "alignment": "LE",
    "meaning": "Alguien con autoridad causa daño a quienes dependen de su poder, incluso sin darse cuenta. En una posición desfavorable, el abuso puede salir a la luz y el tirano puede perder su puesto.",
    "image": "tyrant.jpg",
    "category": "charisma"
  },
  {
    "slug": "betrayal",
    "name": "The Betrayal",
    "alignment": "NE",
    "meaning": "La envidia y el egoísmo pueden esconderse tras una apariencia encantadora y acabar causando daño. En una posición desfavorable, señala un sacrificio personal o la renuncia a una tentación material.",
    "image": "betrayal.jpg",
    "category": "charisma"
  },
  {
    "slug": "liar",
    "name": "The Liar",
    "alignment": "CE",
    "meaning": "Advierte de una pasión obsesiva, no correspondida o destinada a hacer daño. En una posición desfavorable, puede empezar una relación nueva bajo una apariencia poco atractiva.",
    "image": "liar.jpg",
    "category": "charisma"
  }
];
