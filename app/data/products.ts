export const productCategories = [
  { id: 'destacados', title: 'Los más destacados' },
  { id: 'hogar', title: 'Hogar' },
  { id: 'broches-cuelgagafas', title: 'Broches cuelgagafas' },
  { id: 'navidad', title: 'Navidad' },
  { id: 'personalizados', title: 'Personalizados' },
  { id: 'figuras-personalizadas', title: 'Figuras personalizadas' },
  { id: 'juegos-de-mesa', title: 'Juegos de mesa' },
  { id: 'letras-personalizadas', title: 'Letras personalizadas' },
  { id: 'llaveros', title: 'Llaveros' },
  { id: 'otros', title: 'Otros' },
] as const

export type ProductCategory = Exclude<(typeof productCategories)[number]['title'], 'Los más destacados'>

export interface ProductPriceOption {
  label: string
  price?: number
  isAddon?: boolean
}

export const productColors = [
  { name: 'Verde Manzana', hex: '#B5DB81' },
  { name: 'Verde hierba', hex: '#58C680' },
  { name: 'Azul Hielo', hex: '#B5E4E9' },
  { name: 'Amarillo Limón', hex: '#F7DB4A' },
  { name: 'Morado lila', hex: '#B89AD7' },
  { name: 'Bronceado desierto', hex: '#DDCCA7' },
  { name: 'Chocolate oscuro', hex: '#4A2C22' },
  { name: 'Marrón oscuro', hex: '#725D52' },
  { name: 'Verde oscuro', hex: '#6D7950' },
  { name: 'Rojo oscuro', hex: '#A72438' },
  { name: 'Blanco Marfil', hex: '#F2E8D0' },
  { name: 'Rojo Escarlata', hex: '#D84146' },
  { name: 'Terracota', hex: '#B95332' },
  { name: 'Azul marino', hex: '#183A5B' },
  { name: 'Gris', hex: '#808080' },
  { name: 'Carbón', hex: '#252525' },
] as const

export interface Product {
  id: number
  slug: string
  name: string
  price?: number
  priceOptions?: ProductPriceOption[]
  priceNote?: string
  category: ProductCategory
  isPopular?: boolean
  material: string
  description: string
  sizes?: string[]
  formats?: string[]
  model3d?: string
  modelDefaultColor?: string
  image?: string
  images?: string[]
  imageFit?: 'cover' | 'contain'
}

export const products: Product[] = [
  {
    id: 46,
    slug: 'broche-cuelgagafas-paraguas',
    name: 'Broche cuelgagafas con paraguas',
    priceOptions: [
      { label: 'Unidad', price: 8 },
      { label: 'Pack de 4 unidades', price: 30 },
    ],
    category: 'Broches cuelgagafas',
    material: 'PLA',
    description: `Original broche cuelgagafas con forma de paraguas azul, diseñado para sujetar las gafas de forma práctica y divertida. Se coloca sobre la ropa y mantiene las gafas siempre a mano, combinando utilidad y un detalle decorativo llamativo.

Ideal para bolsas, jerséis, chaquetas y bolsillos. Está disponible individualmente o en un pack de 4 unidades para tener varios diseños o compartirlos con familia y amigos.`,
    image: '/images/productos/personalizados/broche-cuelgagafas-paraguas.png',
    imageFit: 'contain',
  },
  {
    id: 47,
    slug: 'broche-cuelgagafas-corazon-gafas',
    name: 'Broche cuelgagafas corazón',
    priceOptions: [
      { label: 'Unidad', price: 8 },
      { label: 'Pack de 4 unidades', price: 30 },
    ],
    category: 'Broches cuelgagafas',
    material: 'PLA',
    description: `Elegante broche cuelgagafas con corazón decorado y gafas rojas, pensado para sujetar las gafas con estilo sobre la ropa. Es una combinación práctica y divertida, perfecta para llevar las gafas siempre cerca sin perder detalle.

Ideal como complemento para el día a día o como regalo original. Disponible individualmente o en un pack de 4 unidades.`,
    image: '/images/productos/personalizados/broche-cuelgagafas-corazon-gafas.jpeg',
    imageFit: 'contain',
  },
  {
    id: 45,
    slug: 'cartel-personalizado-empresas',
    name: 'Cartel personalizado para empresas',
    price: 35,
    category: 'Personalizados',
    material: 'PLA',
    description: `Cartel personalizado para empresas, diseñado a medida con el logo de tu negocio y códigos QR para tus redes sociales. Ideal para destacar tu marca en recepciones, mostradores, escaparates, ferias y eventos.

Personalizamos el diseño con el nombre y los datos de tu empresa. La imagen muestra un ejemplo de un cartel con QR para redes sociales. Incluye una base, varios soportes de impresión y acabados personalizados según el diseño.`,
    image: '/images/productos/personalizados/cartel-personalizado-empresas.png',
    imageFit: 'contain',
  },
  {
    id: 23,
    slug: 'figuras-personalizadas-chibi',
    name: 'Figuras personalizadas estilo chibi',
    priceOptions: [
      { label: 'Familia de 4 personas (incluye peana conjunta)', price: 160 },
      { label: 'Familia de 3 personas (incluye peana conjunta)', price: 130 },
      { label: '2 personas (incluye peana conjunta)', price: 100 },
    ],
    category: 'Figuras personalizadas',
    material: 'PLA',
    description: `Originales figuras personalizadas de estilo chibi que aportarán un toque único, entrañable y lleno de personalidad a tu hogar. Ideales para decorar una estantería, un escritorio o para sorprender con un regalo inolvidable en aniversarios, cumpleaños, bodas o cualquier ocasión especial.

Su diseño totalmente a medida permite recrear a parejas, familias e incluso a tus mascotas con un gran nivel de detalle en el peinado, la ropa, las expresiones y el pelaje. Su elegante acabado en color blanco las convierte en una pieza decorativa minimalista perfecta para lucir tal cual, o en el lienzo ideal si te apetece pintarlas y darles tu propio toque de color.`,
    image: '/images/productos/personalizados/figuras-personalizadas-chibi.png',
  },
  {
    id: 43,
    slug: 'figuras-personalizadas-para-pareja',
    name: 'Figuras personalizadas para pareja',
    priceOptions: [
      { label: 'Familia de 4 personas (incluye peana conjunta)', price: 160 },
      { label: 'Familia de 3 personas (incluye peana conjunta)', price: 130 },
      { label: '2 personas (incluye peana conjunta)', price: 100 },
    ],
    category: 'Figuras personalizadas',
    material: 'PLA',
    description: `Pareja de figuras personalizadas de estilo coleccionable, presentada sobre una peana conjunta. Una idea especial para representar a dos personas y celebrar aniversarios, cumpleaños u otras ocasiones.

Personaliza sus rasgos, peinados y ropa para crear una pieza única. La imagen muestra un ejemplo de diseño.`,
    image: '/images/productos/personalizados/pareja-figuras-personalizadas.png',
  },
  {
    id: 30,
    slug: 'mural-decorativo-personalizado-mascota',
    name: 'Mural decorativo personalizado de mascota',
    priceOptions: [
      { label: 'Tamaño grande', price: 38 },
      { label: 'Tamaño pequeño', price: 25 },
    ],
    category: 'Personalizados',
    material: 'PLA',
    description: `Original mural decorativo personalizado a partir de una fotografía real que aportará un toque único, emotivo y lleno de personalidad a tu hogar. Ideal para decorar el salón, un dormitorio, el recibidor o para sorprender con un regalo inolvidable a cualquier amante de los animales.

Transformamos tu foto favorita en una elegante silueta de líneas geométricas y estilo minimalista que captura a la perfección la esencia y la expresión de tu mascota. Una pieza moderna, ligera y con relieve que convierte tus recuerdos más especiales en una auténtica obra de arte para vestir cualquier pared.

Medidas:
- Modelo grande: 45 cm de alto × 5 mm de grosor (el ancho varía según la foto)
- Modelo pequeño: 24 cm de alto × 5 mm de grosor (el ancho varía según la foto)`,
    sizes: [
      'Modelo grande: 45 cm de alto × 5 mm de grosor (ancho variable según la foto)',
      'Modelo pequeño: 24 cm de alto × 5 mm de grosor (ancho variable según la foto)',
    ],
    image: '/images/productos/personalizados/mural-de-mascota-personalizado.png',
    images: [
      '/images/productos/personalizados/mural-de-mascota-personalizado.png',
      '/images/productos/personalizados/mural-mascota-foto-original.png',
    ],
  },
  {
    id: 27,
    slug: 'letrero-personalizable-relieve',
    name: 'Letrero personalizable con texto en relieve',
    priceNote: 'Precio a consultar según diseño y tamaño.',
    category: 'Personalizados',
    material: 'PLA',
    description: `Original letrero personalizable con relieve que aportará un toque divertido, único y lleno de personalidad a cualquier espacio. Ideal para decorar un escritorio, una estantería o para sorprender con un regalo inolvidable en jubilaciones, cumpleaños, aniversarios o cualquier fecha especial.

Su diseño totalmente a medida te permite elegir el texto, la fecha y la combinación de colores que prefieras para conmemorar ese momento tan importante. Cuenta con letras en relieve y un elegante borde con esquinas biseladas que le dan un acabado moderno, llamativo y de gran legibilidad, perfecto para lucir sobre cualquier superficie.`,
    image: '/images/productos/personalizados/letrero-personalizable-relieve.png',
  },
  {
    id: 2,
    slug: 'figura-personalizada-pintada',
    name: 'Figura personalizada pintada',
    priceOptions: [
      { label: 'Figura humana · 6 cm', price: 39 },
      { label: 'Figura humana · 10 cm', price: 49 },
      { label: 'Figura humana · 15 cm', price: 64 },
      { label: 'Figura humana · 20 cm', price: 79 },
      { label: 'Figura animal · 6 cm', price: 29 },
      { label: 'Figura animal · 10 cm', price: 39 },
      { label: 'Figura animal · 15 cm', price: 54 },
      { label: 'Figura animal · 20 cm', price: 69 },
      { label: 'Complementos para figuras', price: 3, isAddon: true },
      { label: 'Peana sin nombre', price: 5, isAddon: true },
      { label: 'Peana con nombre', price: 10, isAddon: true },
      { label: 'Caja para figura de 6 o 10 cm', price: 10, isAddon: true },
      { label: 'Entrega express (1,5–2 semanas)', price: 20, isAddon: true },
    ],
    category: 'Figuras personalizadas',
    isPopular: true,
    material: 'PLA',
    description: `Convierte a una persona, una afición o una profesión en una figura personalizada pintada, creada especialmente para ti. Es una idea original para regalar o para conservar un recuerdo único de alguien especial.

Diseñamos la figura a partir de tus indicaciones y referencias, cuidando detalles como la ropa, los complementos y la pose. Después la pintamos a mano para dar vida al resultado. Cuéntanos qué persona o temática quieres representar y te ayudaremos a preparar tu diseño.`,
    image: '/images/productos/personalizados/soldado.png',
    images: [
      '/images/productos/personalizados/soldado.png',
      '/images/productos/personalizados/futbolista.png',
    ],
  },
  {
    id: 3,
    slug: 'reno-decorativo',
    name: 'Reno decorativo de 17 cm',
    price: 6.5,
    category: 'Navidad',
    material: 'PLA',
    description:
      'Figura decorativa de reno impresa en 3D, en acabado marrón. Altura aproximada: 17 cm.',
    model3d: '/models/reno.glb',
    modelDefaultColor: '#725D52',
    image: '/images/productos/hogar/RENO_MARRON_17_CM.png',
  },
  {
    id: 41,
    slug: 'gato-navideno',
    name: 'Gato navideño de 11 cm',
    price: 7,
    category: 'Navidad',
    material: 'PLA',
    description: `Figura decorativa de un simpático gato negro con gorro de Papá Noel y jersey rojo. Ideal para dar un toque navideño a tu hogar o para regalar.

Medidas: 11 cm de alto.`,
    image: '/images/productos/navidad/gato-navideno.png',
    images: [
      '/images/productos/navidad/gato-navideno.png',
      '/images/productos/navidad/gato-navideno-detalle.png',
    ],
  },
  {
    id: 42,
    slug: 'adorno-navideno-personalizado',
    name: 'Adorno navideño personalizado',
    price: 4,
    category: 'Navidad',
    material: 'PLA',
    description: `Adorno navideño personalizado con nombre, diseñado para colgar en el árbol y darle un toque único a la decoración. La imagen muestra un ejemplo; puedes personalizar el nombre.

Medidas: 8,6 × 10 × 10,8 cm.`,
    image: '/images/productos/navidad/adorno-navideno-personalizado.png',
  },
  {
    id: 4,
    slug: 'casa-thunder-road-vendetta',
    name: 'Casa para Thunder Road: Vendetta',
    price: 1,
    category: 'Juegos de mesa',
    material: 'PLA',
    description:
      'Pieza impresa en 3D para ambientar tus partidas de Thunder Road: Vendetta. Consulta disponibilidad y opciones.',
    image: '/images/productos/juegos-de-mesa/casathunderroadvendetta.png',
  },
  {
    id: 5,
    slug: 'rampa-thunder-road-vendetta',
    name: 'Rampa para Thunder Road: Vendetta',
    price: 1,
    category: 'Juegos de mesa',
    material: 'PLA',
    description:
      'Pieza impresa en 3D para ambientar tus partidas de Thunder Road: Vendetta. Consulta disponibilidad y opciones.',
    image: '/images/productos/juegos-de-mesa/Rampathunderroadvendetta.png',
  },
  {
    id: 6,
    slug: 'cascanueces-rojo',
    name: 'Cascanueces navideño rojo',
    price: 6.5,
    category: 'Navidad',
    material: 'PLA',
    description: `Llamativo cascanueces navideño en un vibrante color rojo que aportará un toque moderno y un ambiente festivo a tu hogar. Ideal para decorar una estantería, el recibidor o para regalar.

Su diseño minimalista y su acabado texturizado reinventan todo un clásico de la Navidad, convirtiéndolo en una pieza decorativa contemporánea y con mucha personalidad que llamará la atención en cualquier rincón.

Medidas: 20,9 cm de alto.`,
    image: '/images/productos/navidad/cascanueces-rojo.png',
    model3d: '/models/cascanueces-rojo.glb',
    modelDefaultColor: '#D84146',
  },
  {
    id: 7,
    slug: 'reyes-magos-blancos',
    name: 'Reyes Magos decorativos blancos',
    price: 15,
    category: 'Navidad',
    material: 'PLA',
    description: `Elegante conjunto de los Reyes Magos en un impecable color blanco que aportará sofisticación y un toque de paz a tu decoración navideña. Ideal para crear un belén moderno, lucir sobre una consola o sorprender con un regalo especial.

Su diseño minimalista de líneas fluidas y envolventes reinventa la tradición, convirtiéndolos en unas figuras decorativas atemporales que encajan a la perfección en cualquier estilo de hogar.

Medidas: 12 cm de alto cada figura.`,
    image: '/images/productos/navidad/reyes-magos-blancos.png',
    model3d: '/models/tres-magos.glb',
    modelDefaultColor: '#F2E8D0',
  },
  {
    id: 8,
    slug: 'abrazo-sagrado-natividad',
    name: 'Abrazo sagrado de la Natividad',
    price: 7.5,
    category: 'Navidad',
    material: 'PLA',
    description: `Conmovedora figura del Abrazo sagrado de la Natividad en un puro color blanco que aportará ternura y un ambiente de paz a tu hogar. Ideal para presidir un mueble, crear un rincón navideño muy especial o para hacer un regalo entrañable.

Su diseño minimalista de líneas suaves y envolventes transmite calidez y protección, ofreciendo una visión contemporánea y muy emotiva de la Sagrada Familia que encajará a la perfección con cualquier estilo decorativo.

Medidas: 8,6 × 6,2 × 10 cm.`,
    image: '/images/productos/navidad/abrazo-sagrado-natividad.png',
    model3d: '/models/abrazo-sagrado-natividad.glb',
    modelDefaultColor: '#F2E8D0',
  },
  {
    id: 9,
    slug: 'conejo-decorativo-contenedor',
    name: 'Conejo decorativo con contenedor',
    price: 12,
    category: 'Hogar',
    material: 'PLA',
    description: `Original figura decorativa con forma de conejo en tonos blanco y rojo que aportará un toque divertido y funcional a tu hogar. Ideal para decorar la habitación de los más pequeños, una estantería o como detalle sorpresa para regalar.

Su diseño moderno y texturizado esconde un secreto: la parte inferior sirve como un práctico contenedor, perfecto para guardar pequeños dulces, bombones o pequeños tesoros, combinando a la perfección decoración y utilidad.

Medidas: 17,2 cm de alto.`,
    image: '/images/productos/hogar/conejo-contenedor-abierto.png',
    model3d: '/models/conejo-decorativo.glb',
    modelDefaultColor: '#F2E8D0',
    images: [
      '/images/productos/hogar/conejo-contenedor-abierto.png',
      '/images/productos/hogar/conejo-contenedor-cerrado.png',
    ],
  },
  {
    id: 10,
    slug: 'pareja-buhos-decorativos',
    name: 'Pareja de búhos decorativos',
    price: 15,
    category: 'Hogar',
    material: 'PLA',
    description: `Encantadora pareja de búhos decorativos en contraste blanco y negro que aportará un toque de sabiduría y elegancia a tu hogar. Ideal para decorar una estantería, un escritorio o para hacer un regalo muy original.

Su diseño texturizado de líneas elegantes y su estilo minimalista los convierten en unas piezas muy versátiles, perfectas para lucir juntas o por separado. Una propuesta contemporánea que encajará a la perfección con cualquier tipo de decoración.

Medidas:
- Búho blanco: 9,1 × 10,8 × 11,5 cm
- Búho negro: 9,45 × 9,6 × 9,1 cm`,
    image: '/images/productos/hogar/pareja-buhos-decorativos.png',
    model3d: '/models/buhos-un-color.glb',
    modelDefaultColor: '#F2E8D0',
  },
  {
    id: 35,
    slug: 'jarron-moderno-japandi',
    name: 'Jarrón moderno estilo Japandi',
    priceOptions: [
      { label: 'Jarrón grande: 22 cm de alto × 14 cm de ancho', price: 20 },
      { label: 'Jarrón pequeño: 16 cm de alto × 12 cm de ancho', price: 12 },
    ],
    category: 'Hogar',
    material: 'PLA',
    description: `Elegante jarrón moderno de estilo japonés y escandinavo (Japandi) en un cálido tono arena natural que aportará serenidad, armonía y un toque sofisticado a tu hogar. Ideal para decorar una mesa de centro, una estantería o el recibidor, o para sorprender con un regalo minimalista y atemporal.

Su cuidado diseño combina una base lisa con un cuerpo y cuello de finas líneas verticales acanaladas que crean un sutil juego de luces y texturas. Una pieza versátil y equilibrada, perfecta para lucir con flores secas, ramas decorativas o simplemente por sí sola como elemento escultórico en cualquier estancia.

Medidas:
- Jarrón grande: 22 cm de alto × 14 cm de ancho
- Jarrón pequeño: 16 cm de alto × 12 cm de ancho`,
    sizes: [
      'Jarrón grande: 22 cm de alto × 14 cm de ancho',
      'Jarrón pequeño: 16 cm de alto × 12 cm de ancho',
    ],
    image: '/images/productos/hogar/jarron_MIGS3D.png',
    imageFit: 'contain',
  },
  {
    id: 11,
    slug: 'recipientes-hexagonales-magneticos',
    name: 'Recipientes hexagonales magnéticos',
    priceOptions: [
      { label: 'Unidad individual', price: 7 },
      { label: 'Kit de 3 unidades', price: 18 },
      { label: 'Kit de 6 unidades', price: 30 },
      { label: 'Kit de 9 unidades' },
    ],
    category: 'Juegos de mesa',
    material: 'PLA',
    formats: ['Unidad individual', 'Kit de 3 unidades', 'Kit de 6 unidades', 'Kit de 9 unidades'],
    description: `Prácticos recipientes hexagonales para recursos que aportarán orden y un toque de color a tus partidas de juegos de mesa. Ideales para mantener tus tokens, monedas o dados perfectamente organizados en la mesa o para hacer un regalo muy útil a cualquier aficionado.

Su ingenioso diseño cuenta con un sistema magnético que te permite unir varios cuencos entre sí para crear tu zona de juego a medida y evitar que las piezas se dispersen. Están disponibles en distintos colores y puedes adquirirlos de manera individual o elegir entre cómodos kits modulares de 3, 6 o 9 unidades para adaptarse a las necesidades de tus juegos favoritos.

Medidas:
- Recipiente: 10 × 8,8 × 2,2 cm
- Formatos: Unidad individual o kits de 3, 6 o 9 unidades en varios colores.`,
    image: '/images/productos/juegos-de-mesa/recipientes-hexagonales-magneticos.png',
  },
  {
    id: 12,
    slug: 'gato-decorativo-farolillo-colgante',
    name: 'Gato decorativo con farolillo colgante',
    price: 10,
    category: 'Hogar',
    material: 'PLA',
    description: `Encantadora figura decorativa de un gato blanco sosteniendo un farolillo colgante que aportará calidez, ternura y un toque mágico a tu hogar. Ideal para colocar en el borde de una estantería, una mesilla de noche o para hacer un regalo inolvidable a cualquier amante de los gatos.

Su diseño minimalista y juguetón aprovecha el borde del mueble para crear una escena llena de vida. El farolillo incluye una luz LED a pilas que proporciona una iluminación suave y acogedora. También admite velas de hasta 4 cm de diámetro para iluminar cualquier rincón.

Medidas:
- Gato: 16 cm de alto
- Lámpara: 9,2 cm de alto (apta para velas de hasta 4 cm de diámetro)`,
    image: '/images/productos/hogar/gato-farolillo-estanteria.webp',
    images: [
      '/images/productos/hogar/gato-farolillo-estanteria.webp',
      '/images/productos/hogar/gato-decorativo-detalle.webp',
      '/images/productos/hogar/gato-farolillo-colgante.webp',
      '/images/productos/hogar/farolillo-encendido.webp',
    ],
    model3d: '/models/gato-farolillo-colgante.glb',
    modelDefaultColor: '#F2E8D0',
  },
  {
    id: 13,
    slug: 'la-casita-del-pino',
    name: 'La Casita del Pino',
    price: 6,
    category: 'Navidad',
    material: 'PLA',
    description: `Encantadora decoración navideña «La Casita del Pino» que aportará calidez, magia y un ambiente de cuento a tu hogar. Ideal para colgar en el árbol de Navidad, iluminar un rincón especial o para hacer un regalo entrañable.

Su original diseño con forma de piña, pequeña chimenea y puerta con ventana deja pasar una luz cálida y acogedora a través de sus escamas. Gracias a su práctica cuerda superior, puedes colgarla fácilmente en las ramas del árbol o colocarla sobre cualquier superficie, adaptándose a velas de té de hasta 4 cm de diámetro.

Medidas:
- Casita: 11,2 cm de alto (apta para velas de té de hasta 4 cm de diámetro)`,
    image: '/images/productos/navidad/la-casita-del-pino.png',
    model3d: '/models/la-casita-del-pino.glb',
    modelDefaultColor: '#DDCCA7',
  },
  {
    id: 14,
    slug: 'conjunto-buey-y-mula',
    name: 'Conjunto de buey y mula',
    price: 8,
    category: 'Navidad',
    material: 'PLA',
    description: `Bonito conjunto de buey y mula en un cálido tono arena natural que aportará ternura y armonía a tu decoración navideña. Ideal para completar un belén moderno, lucir sobre una cómoda o hacer un regalo muy especial.

Su diseño minimalista, con elegantes pliegues y líneas suaves que envuelven ambas figuras, reinventa estos clásicos personajes con un aire contemporáneo y atemporal. El complemento perfecto para acompañar a la Sagrada Familia y crear un rincón acogedor en cualquier estilo de hogar.

Medidas:
- Buey: 8,7 × 3,5 × 7 cm
- Mula: 6,5 × 2,7 × 7 cm`,
    image: '/images/productos/navidad/conjunto-buey-y-mula.png',
    model3d: '/models/conjunto-buey-y-mula.glb',
    modelDefaultColor: '#DDCCA7',
  },
  {
    id: 15,
    slug: 'adorno-gato-copo-de-nieve',
    name: 'Adorno navideño de gato y copo de nieve',
    price: 3,
    category: 'Navidad',
    material: 'PLA',
    description: `Simpático adorno navideño de un gato colgando de un copo de nieve en un suave tono blanco que aportará ternura y un toque divertido a tu hogar. Ideal para colgar en el árbol de Navidad, dar vida a un rincón festivo o para hacer un detalle inolvidable a cualquier amante de los gatos.

Su diseño alegre y lleno de encanto captura a un pequeño gatito sonriente aferrado con sus patitas al copo de nieve, combinando la magia invernal con una escena muy entrañable. Cuenta con una práctica anilla superior para que puedas colgarlo fácilmente en cualquier rama y disfrutar de una decoración original y llena de personalidad.

Medidas:
- Adorno: 5,2 cm de alto`,
    image: '/images/productos/navidad/adorno-gato-copo-de-nieve.png',
    model3d: '/models/adorno-gato-copo-de-nieve.glb',
    modelDefaultColor: '#F2E8D0',
  },
  {
    id: 31,
    slug: 'posavasos-flor-de-pascua',
    name: 'Posavasos Flor de Pascua con maceta',
    price: 20,
    category: 'Navidad',
    material: 'PLA',
    description: `Original set de posavasos navideño con forma de Flor de Pascua (Poinsettia) en tonos rojo y blanco que aportará calidez, alegría y un ambiente festivo muy especial a tu hogar. Ideal para vestir la mesa en las comidas y cenas de Navidad, decorar una cómoda o sorprender con un regalo tan práctico como encantador.

Su ingenioso diseño 2 en 1 combina utilidad y espíritu navideño a la perfección: cada una de sus flores en rojo y blanco, con delicados detalles en sus pétalos, funciona como un posavasos individual. Cuando no los estés usando, se colocan sobre sus originales tallos a rayas rojas y blancas, al estilo bastón de caramelo, y su maceta roja para lucir como una preciosa planta navideña que no necesita cuidados.

Medidas:
- Planta completa: 20 cm de alto`,
    image: '/images/productos/navidad/posavasos-flor-de-pascua.png',
  },
  {
    id: 32,
    slug: 'contenedor-cupcake-pan-jengibre',
    name: 'Contenedor de cupcake de pan de jengibre',
    price: 12,
    category: 'Navidad',
    material: 'PLA',
    description: `Encantador contenedor navideño con forma de cupcake y muñeco de pan de jengibre en tonos rojo, blanco y marrón que aportará un toque dulce, divertido y muy acogedor a tu hogar. Ideal para guardar bombones, pequeños detalles o accesorios cotidianos, decorar la cocina o el salón en Navidad, o sorprender con un regalo tan práctico como original.

Su cuidado diseño combina una base roja acanalada, inspirada en los clásicos moldes de magdalena, con una tapa blanca que imita un apetitoso glaseado derretido. Como broche final, un simpático muñeco de jengibre corona la tapa y sirve tanto de detalle decorativo como de práctico tirador para abrir y cerrar el recipiente con total comodidad.

Medidas:
- Contenedor grande: 10,6 × 10,6 × 11,5 cm
- Contenedor pequeño: 9 × 9 × 10 cm`,
    sizes: [
      'Contenedor grande: 10,6 × 10,6 × 11,5 cm',
      'Contenedor pequeño: 9 × 9 × 10 cm',
    ],
    image: '/images/productos/navidad/contenedores-cupcake-pan-jengibre.png',
    images: [
      '/images/productos/navidad/contenedores-cupcake-pan-jengibre.png',
      '/images/productos/navidad/contenedor-cupcake-pan-jengibre-abierto.png',
    ],
    imageFit: 'contain',
  },
  {
    id: 33,
    slug: 'contenedor-gnomo-navideno',
    name: 'Contenedor de gnomo navideño',
    price: 12,
    category: 'Navidad',
    material: 'PLA',
    description: `Encantador contenedor con forma de gnomo navideño en cálidos tonos arena, rojo y blanco que aportará ternura, alegría y un ambiente muy acogedor a tu hogar durante las fiestas. Ideal para guardar bombones, dulces o pequeños objetos, decorar una estantería o mesa de centro, o para sorprender con un regalo tan práctico como adorable.

Su cuidado diseño combina un cuerpo acanalado de estilo moderno, una barba con sutil relieve texturizado y su simpática nariz redondeada. Además, su clásico gorro puntiagudo —en versión rojo liso o con alegres rayas rojas y blancas— hace las veces de tapa extraíble para que puedas abrirlo cómodamente y mantener tus cosas guardadas con mucho encanto.

Medidas:
- Contenedor grande: 11,3 × 11,4 × 16 cm
- Contenedor pequeño: 9,6 × 9,7 × 14 cm`,
    sizes: [
      'Contenedor grande: 11,3 × 11,4 × 16 cm',
      'Contenedor pequeño: 9,6 × 9,7 × 14 cm',
    ],
    image: '/images/productos/navidad/contenedor-gnomo-navideno.png',
    images: [
      '/images/productos/navidad/contenedor-gnomo-navideno.png',
      '/images/productos/navidad/contenedor-gnomo-navideno-abierto.png',
    ],
    imageFit: 'contain',
  },
  {
    id: 16,
    slug: 'posavasos-monstera-con-maceta',
    name: 'Posavasos Monstera con maceta',
    price: 20,
    category: 'Hogar',
    isPopular: true,
    material: 'PLA',
    description: `Original set de posavasos con forma de planta Monstera, disponible en diferentes combinaciones de color como verde oliva y arena o morado y arena, que aportará frescura, estilo y un toque natural a tu hogar. Ideal para decorar la mesa del salón, un escritorio o para sorprender con un regalo tan práctico como decorativo.

Su ingenioso diseño 2 en 1 combina utilidad y decoración a la perfección: cada una de sus hojas con delicadas nervaduras en contraste funciona como un posavasos individual, y cuando no los estés usando, se colocan sobre los tallos de su maceta texturizada para lucir como una preciosa planta que no necesita cuidados.

Medidas:
- Planta completa: 26,3 cm de alto
- Maceta: 8,67 × 8,7 × 7 cm
- Hoja (posavasos): 10,8 × 12,5 × 0,2 cm`,
    image: '/images/productos/hogar/monstera-posavasos-planta.webp',
    images: [
      '/images/productos/hogar/monstera-posavasos-planta.webp',
      '/images/productos/hogar/planta-monstera-posavasos.webp',
      '/images/productos/hogar/posavasos-hoja-monstera.webp',
      '/images/productos/hogar/set-posavasos-monstera.webp',
      '/images/productos/hogar/monstera-posavasos-morada.png',
    ],
  },
  {
    id: 28,
    slug: 'posavasos-monstera-thai-constellation',
    name: 'Posavasos Monstera Thai Constellation con maceta',
    price: 20,
    category: 'Hogar',
    material: 'PLA',
    description: `Llamativo set de posavasos con forma de planta Monstera Thai Constellation en tonos verde y blanco que aportará frescura, originalidad y un toque botánico muy especial a tu hogar. Ideal para decorar la mesa del salón, un escritorio o para sorprender con un regalo tan práctico como decorativo a cualquier amante de las plantas.

Su ingenioso diseño 2 en 1 combina estética y utilidad a la perfección: cada una de sus hojas, con el característico patrón variegado en verde y blanco, funciona como un posavasos individual. Cuando no los estés utilizando, se colocan sobre su elegante maceta blanca con relieve geométrico de ondas para lucir como una preciosa planta que no necesita cuidados.

Medidas:
- Planta completa: 27 cm de alto`,
    image: '/images/productos/hogar/monstera-thai-constellation-posavasos.png',
  },
  {
    id: 29,
    slug: 'bonsai-decorativo-tronco-retorcido',
    name: 'Bonsái decorativo de tronco retorcido',
    price: 20,
    category: 'Hogar',
    material: 'PLA',
    description: `Llamativo bonsái decorativo de tronco retorcido en un elegante contraste rojo y negro que aportará armonía, personalidad y un toque zen muy especial a tu hogar. Ideal para decorar el salón, un escritorio, una estantería o para sorprender con un regalo tan original como duradero.

Su cuidado diseño combina un tronco negro de líneas sinuosas y textura orgánica con copas de follaje en un vibrante color rojo con un llamativo acabado texturizado. Todo ello reposa sobre una moderna maceta roja decorada con finas líneas blancas, permitiéndote disfrutar de toda la belleza y serenidad de un bonsái sin necesidad de cuidados ni riego.

Medidas:
- Bonsái: 24 × 16 cm`,
    image: '/images/productos/hogar/bonsai-retorcido.png',
  },
  {
    id: 17,
    slug: 'letras-personalizadas-para-chicas',
    name: 'Letra personalizada con nombre: Dafne',
    priceOptions: [
      { label: 'Modelo básico predeterminado', price: 29 },
      { label: 'Personalizada con temática', price: 35 },
    ],
    category: 'Letras personalizadas',
    isPopular: true,
    material: 'PLA',
    description: `Letra personalizada con el nombre Dafne, ideal para decorar habitaciones infantiles, escritorios o estanterías, y para sorprender con un regalo especial en cumpleaños, nacimientos o cualquier ocasión.

El diseño combina una inicial rosa con el nombre en blanco y detalles decorativos de osito, globo, nubes y estrellas. Puedes personalizar la inicial, el nombre y los colores para crear una pieza única y hecha con mucho mimo.

Medidas:
- Letra grande: 20 × 20 × 2,5 cm
- Nombre completo: 25 × 10 × 1,8 cm (largo × alto × ancho)`,
    image: '/images/productos/personalizados/letras-personalizadas-dafne-estrella.png',
  },
  {
    id: 34,
    slug: 'letras-personalizadas-para-chicos',
    name: 'Letra personalizada con nombre: Aizen',
    priceOptions: [
      { label: 'Modelo básico predeterminado', price: 29 },
      { label: 'Personalizada con temática', price: 35 },
    ],
    category: 'Letras personalizadas',
    material: 'PLA',
    description: `Letra personalizada con el nombre Aizen, ideal para decorar habitaciones infantiles, escritorios o estanterías, y para sorprender con un regalo especial en cumpleaños o cualquier ocasión.

El diseño combina una inicial azul con detalles de inspiración anime y una figura decorativa. Puedes personalizar la inicial, el nombre, los colores y la temática para crear una pieza única a tu gusto.

Medidas:
- Letra grande: 20 × 20 × 2,5 cm
- Nombre completo: 25 × 10 × 1,8 cm (largo × alto × ancho)`,
    image: '/images/productos/personalizados/letras-personalizadas-aizen.png',
  },
  {
    id: 36,
    slug: 'letras-personalizadas-alex',
    name: 'Letra personalizada con nombre: Alex',
    priceOptions: [
      { label: 'Modelo básico predeterminado', price: 29 },
      { label: 'Personalizada con temática', price: 35 },
    ],
    category: 'Letras personalizadas',
    material: 'PLA',
    description: `Letra personalizada con el nombre Alex, ideal para decorar una habitación infantil o sorprender con un regalo hecho a medida.

El diseño combina una inicial azul con el nombre en blanco y detalles deportivos de fútbol y baloncesto. Puedes personalizar la inicial, el nombre y los colores.

Medidas:
- Letra grande: 20 × 20 × 2,5 cm
- Nombre completo: 25 × 10 × 1,8 cm (largo × alto × ancho)`,
    image: '/images/productos/personalizados/letras-personalizadas-alex.png',
  },
  {
    id: 37,
    slug: 'letras-personalizadas-daniela',
    name: 'Letra personalizada con nombre: Daniela',
    priceOptions: [
      { label: 'Modelo básico predeterminado', price: 29 },
      { label: 'Personalizada con temática', price: 35 },
    ],
    category: 'Letras personalizadas',
    material: 'PLA',
    description: `Letra personalizada con el nombre Daniela, ideal para decorar una habitación infantil o sorprender con un regalo hecho a medida.

El diseño combina una inicial azul con el nombre en naranja y detalles amarillos de inspiración anime. Puedes personalizar la inicial, el nombre, los colores y la temática.

Medidas:
- Letra grande: 20 × 20 × 2,5 cm
- Nombre completo: 25 × 10 × 1,8 cm (largo × alto × ancho)`,
    image: '/images/productos/personalizados/letras-personalizadas-daniela.png',
  },
  {
    id: 38,
    slug: 'letras-personalizadas-david',
    name: 'Letra personalizada con nombre: David',
    priceOptions: [
      { label: 'Modelo básico predeterminado', price: 29 },
      { label: 'Personalizada con temática', price: 35 },
    ],
    category: 'Letras personalizadas',
    material: 'PLA',
    description: `Letra personalizada con el nombre David, ideal para decorar una habitación infantil o sorprender con un regalo hecho a medida.

El diseño combina una inicial azul claro con el nombre en blanco y motivos de rayos, estrellas y figuras geométricas. Puedes personalizar la inicial, el nombre y los colores.

Medidas:
- Letra grande: 20 × 20 × 2,5 cm
- Nombre completo: 25 × 10 × 1,8 cm (largo × alto × ancho)`,
    image: '/images/productos/personalizados/letras-personalizadas-david.png',
  },
  {
    id: 39,
    slug: 'letras-personalizadas-giulia',
    name: 'Letra personalizada con nombre: Giulia',
    priceOptions: [
      { label: 'Modelo básico predeterminado', price: 29 },
      { label: 'Personalizada con temática', price: 35 },
    ],
    category: 'Letras personalizadas',
    material: 'PLA',
    description: `Letra personalizada con el nombre Giulia, ideal para decorar una habitación infantil o sorprender con un regalo hecho a medida.

El diseño combina una inicial violeta con el nombre en blanco y detalles dulces de globos, estrellas y golosinas. Puedes personalizar la inicial, el nombre y los colores.

Medidas:
- Letra grande: 20 × 20 × 2,5 cm
- Nombre completo: 25 × 10 × 1,8 cm (largo × alto × ancho)`,
    image: '/images/productos/personalizados/letras-personalizadas-giulia.png',
  },
  {
    id: 40,
    slug: 'letras-personalizadas-iker',
    name: 'Letra personalizada con nombre: Iker',
    priceOptions: [
      { label: 'Modelo básico predeterminado', price: 29 },
      { label: 'Personalizada con temática', price: 35 },
    ],
    category: 'Letras personalizadas',
    material: 'PLA',
    description: `Letra personalizada con el nombre Iker, ideal para decorar una habitación infantil o sorprender con un regalo hecho a medida.

El diseño combina una inicial azul con el nombre en blanco y detalles de nubes, estrellas, un globo y un balón de fútbol. Puedes personalizar la inicial, el nombre y los colores.

Medidas:
- Letra grande: 20 × 20 × 2,5 cm
- Nombre completo: 25 × 10 × 1,8 cm (largo × alto × ancho)`,
    image: '/images/productos/personalizados/letras-personalizadas-iker.png',
  },
  {
    id: 18,
    slug: 'inserto-organizador-nijar',
    name: 'Inserto organizador para Níjar',
    price: 12,
    category: 'Juegos de mesa',
    material: 'PLA',
    description: `Práctico inserto organizador para el juego de mesa Níjar en un llamativo color azul que aportará orden, comodidad y rapidez a todas tus partidas. Ideal para mantener cada componente perfectamente clasificado, ahorrar tiempo de preparación o hacer un regalo muy útil a cualquier aficionado a los juegos de mesa.

Su diseño modular cuenta con múltiples bandejas independientes y compartimentos de distintos tamaños pensados para organizar cartas, fichas y recursos sin que se mezclen. Al ser extraíbles, podrás llevar las bandejas directamente de la caja a la mesa para empezar a jugar al instante y recoger todo en cuestión de segundos.

Medidas:
- Diseñado a medida para encajar perfectamente en la caja original del juego Níjar.`,
    image: '/images/productos/juegos-de-mesa/inserto-organizador-nijar.webp',
  },
  {
    id: 24,
    slug: 'inserto-organizador-eternal-decks',
    name: 'Inserto organizador para Eternal Decks',
    category: 'Juegos de mesa',
    material: 'PLA',
    description: `Práctico inserto organizador para el juego de mesa Eternal Decks en un atractivo tono lila que aportará orden, comodidad y un toque de color a todas tus partidas. Ideal para mantener cada mazo y componente perfectamente protegido, agilizar la preparación en mesa o para hacer un regalo muy útil a cualquier aficionado a los juegos de mesa.

Su cuidado diseño modular aprovecha al máximo el interior de la caja con compartimentos independientes para clasificar los distintos mazos, un espacio central alargado para guardar los accesorios o tapetes y bandejas específicas para las cartas de mayor tamaño. Además, incorpora prácticas muescas en los bordes para coger las cartas con total facilidad sin dañarlas, permitiéndote empezar a jugar al instante y recoger todo en cuestión de segundos.

Medidas:
- Diseñado a medida para encajar perfectamente en la caja original del juego Eternal Decks.`,
    image: '/images/productos/juegos-de-mesa/inserto-organizador-eternal-decks.png',
  },
  {
    id: 25,
    slug: 'juego-de-mesa-sabacc',
    name: 'Juego de mesa Sabacc completo',
    category: 'Juegos de mesa',
    material: 'PLA',
    description: `Espectacular juego de mesa completo de Sabacc que aportará emoción, estrategia y un toque galáctico a tus tardes de juegos. Ideal para disfrutar de partidas épicas con amigos y familia o para sorprender con un regalo inolvidable a cualquier amante de los juegos de mesa y la ciencia ficción.

Su cuidado diseño incluye todos los componentes con un nivel de detalle increíble para sumergirte de lleno en la partida: cartas hexagonales en tonos rojo, blanco, naranja y negro, dados, fichas rectangulares en acabado plateado y fichas circulares de apuesta en tonos naranja y metalizado. Un set resistente, original y con relieve, perfecto para llevar la auténtica experiencia del juego directamente a tu mesa.`,
    image: '/images/productos/juegos-de-mesa/sabacc-completo.png',
  },
  {
    id: 19,
    slug: 'portavelas-corazon-acanalado',
    name: 'Portavelas corazón acanalado',
    price: 5,
    category: 'Hogar',
    material: 'PLA',
    description: `Romántico portavelas con forma de corazón en un intenso color rojo que aportará calidez y un ambiente íntimo y acogedor a tu hogar. Ideal para decorar una cena especial, dar un toque de luz a la mesilla de noche o sorprender con un detalle lleno de encanto en aniversarios, San Valentín o cualquier ocasión.

Su moderno diseño acanalado le da una textura original y contemporánea que realza la luz cálida de la vela en su interior. Además, su formato práctico y compacto se adapta perfectamente a velas de té LED de hasta 40 mm de diámetro para iluminar cualquier rincón de forma segura y decorativa.

Medidas:
- Soporte: 8,6 cm de ancho × 4,1 cm de alto (apto para velas LED de hasta 40 mm de diámetro)`,
    image: '/images/productos/hogar/portavelas-corazon-rojo.png',
    images: [
      '/images/productos/hogar/portavelas-corazon-rojo.png',
      '/images/productos/hogar/portavelas-corazon-encendido.png',
    ],
    model3d: '/models/portavelas-corazon-acanalado.glb',
    modelDefaultColor: '#D84146',
  },
  {
    id: 20,
    slug: 'duo-cactus-efecto-punto',
    name: 'Dúo de cactus decorativos con efecto punto',
    price: 12,
    category: 'Hogar',
    material: 'PLA',
    description: `Encantador dúo de cactus con efecto punto en tonos verde oliva y arena que aportará calidez, frescura y un toque artesanal a tu hogar. Ideal para decorar un escritorio, una estantería o para hacer un regalo muy original a quienes adoran las plantas pero prefieren olvidarse de regarlas.

Su cuidado diseño imita a la perfección la textura del tejido de punto tanto en los cactus como en sus macetas, rematado con pequeños detalles en las puntas que les dan un aire súper acogedor. Un conjunto versátil y lleno de encanto, perfecto para lucir juntos o por separado en cualquier rincón.

Medidas:
- Cactus pequeño: 4,2 cm de diámetro × 8,2 cm de alto
- Cactus grande: 6,3 cm de diámetro × 12 cm de alto`,
    image: '/images/productos/hogar/duo-cactus-efecto-punto.png',
  },
  {
    id: 21,
    slug: 'tarjeta-de-visita-personalizada',
    name: 'Tarjeta de visita personalizada',
    priceNote: 'Precio a consultar según diseño.',
    category: 'Otros',
    material: 'PLA',
    description: `Original tarjeta de visita personalizada que aportará un toque moderno, profesional y diferenciador a tu marca. Ideal para destacar en eventos, ferias, reuniones con clientes o para causar una primera impresión inolvidable.

Su diseño totalmente a medida te permite incluir tu logotipo, tus datos de contacto y un práctico código QR integrado para dirigir a tus clientes directamente a tu web o redes sociales con un solo escaneo. Una alternativa resistente, duradera y con relieve que rompe con las tradicionales tarjetas de papel.

Medidas:
- Tarjeta: 8,5 × 5,5 × 0,2 cm`,
    image: '/images/productos/otros/tarjeta-visita-personalizada.png',
  },
  {
    id: 44,
    slug: 'esquina-libros-dr-doom',
    name: 'Esquina de libros Dr. Doom',
    price: 20,
    category: 'Otros',
    material: 'PLA',
    description: `Esquina de libros decorativa con una figura de Dr. Doom sentada en su trono, ideal para completar la decoración de una estantería.

Medidas: 16,8 × 8,4 × 5,6 cm.`,
    image: '/images/productos/otros/esquina-libros-dr-doom.png',
  },
  {
    id: 22,
    slug: 'portal-belen-columnas-trenzadas',
    name: 'Portal de belén con columnas trenzadas',
    price: 10,
    category: 'Navidad',
    material: 'PLA',
    description: `Bonito portal de belén en tonos naturales que aportará calidez y un ambiente acogedor a tu decoración navideña. Ideal para enmarcar la Sagrada Familia, lucir sobre una cómoda o mesa, o para hacer un regalo muy especial.

Su diseño minimalista, con elegantes columnas trenzadas y un tejado a dos aguas con un sutil acabado texturizado, ofrece el escenario perfecto para dar protagonismo a tus figuras navideñas. Una pieza atemporal y versátil que encajará a la perfección en cualquier estilo de hogar.

Medidas:
- Portal de belén: 20 × 26,3 × 17,7 cm`,
    image: '/images/productos/navidad/portal-belen-columnas-trenzadas.png',
    model3d: '/models/portal-belen-columnas-trenzadas.glb',
    modelDefaultColor: '#DDCCA7',
  },
  {
    id: 26,
    slug: 'belen-completo-tonos-naturales',
    name: 'Belén completo en tonos naturales',
    price: 35,
    category: 'Navidad',
    isPopular: true,
    material: 'PLA',
    description: `Elegante set de belén completo en tonos naturales que aportará calidez, paz y un ambiente muy especial a tu hogar durante la Navidad. Ideal para presidir una mesa, una consola o el recibidor, o para sorprender con un regalo inolvidable y atemporal.

Su cuidado diseño minimalista de líneas fluidas y envolventes reinventa la tradición con un estilo contemporáneo que encaja en cualquier decoración. El conjunto incluye el portal de columnas trenzadas, la Sagrada Familia, los tres Reyes Magos, el buey y la mula; al ser piezas independientes, podrás distribuirlas a tu gusto y combinarlas con musgo o elementos naturales para crear un rincón navideño único.

Medidas:
- Portal de belén: 20 × 26,3 × 17,7 cm
- Sagrada Familia: 8,6 × 6,2 × 10 cm
- Reyes Magos (3 figuras): 12 cm de alto cada una
- Buey: 8,7 × 3,5 × 7 cm
- Mula: 6,5 × 2,7 × 7 cm`,
    image: '/images/productos/navidad/belen-completo-decorado.jpg',
    images: [
      '/images/productos/navidad/belen-completo-decorado.jpg',
      '/images/productos/navidad/belen-completo-tonos-naturales.jpg',
    ],
    imageFit: 'contain',
  },
]
