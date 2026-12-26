/* Country, currency and language selector (2026-12-18). Loaded after site.js.
   Perú shows S/, Estados Unidos shows US$ (example conversion, see soles() in site.js, until she sets her prices per region).
   English translates everything. The long texts are our translation, as an example, until she sends her English version.
   In Shopify this is Markets (fixed prices per market) and Translate & Adapt. */
(() => {
  const SHAPE = { 'triángulo': 'Triangle', 'clásico': 'Classic', 'amarrable': 'Tie-On', 'bandeau': 'Bandeau', 'sleek': 'Sleek', 'recogido': 'Gathered', 'deportivo': 'Sport', 'full': 'Full', 'con nudo': 'Knotted', 'un hombro': 'One-Shoulder', 'sostén': 'Bra', 'tiro alto': 'Mid-Rise', 'cheeky': 'Cheeky' };
  const KINDEN = { Top: 'Top', Bottom: 'Bottom', Entero: 'One-Piece' };
  const D = {
    /* v2.21 (2026-12-25). Mission, vision, contact and "Tigrilo in the Wild": the English is Carito's, as polished in the prototype comments of 2026-12-25. The rest is our translation */
    ...STORY_EN,
    "Tigrilo Bajo el Sol": "Tigrilo in the Wild",
    "Pucallpa, Perú": "Pucallpa, Peru",
    "años juntas, desde 2018": "years together, since 2018",
    "horas de bordado a mano por bikini": "hours of hand embroidery per bikini",
    "El arte y los detalles detrás de cada pieza": "The Art and Details Behind Each Piece",
    "Fundadora y directora creativa": "Founder & Creative Director",
    "Los orígenes de Tigrilo": "The Origins of Tigrilo",
    "Volver a Historia": "Back to Our Story",
    "Sigue conociéndolas": "Keep meeting them",
    "Conoce a Sucy Gomez": "Meet Sucy Gomez", "Conoce a Jovita Maynas": "Meet Jovita Maynas", "Conoce a Loidi Canallo": "Meet Loidi Canallo",
    "Nuestra misión": "Our mission", "Nuestra visión": "Our vision",
    "Hablemos": "Get in touch",
    "Envíos y entregas": "Shipping and delivery",
    "Preparamos tu pedido en 1 a 2 días hábiles.": "We prepare your order within 1 to 2 business days.",
    "Tiempo de entrega de 1 a 2 días hábiles.": "Delivery takes 1 to 2 business days.",
    "Tarifa fija de S/ 15, sin mínimo de compra.": "Flat rate of S/ 15, no minimum purchase.",
    "Tiempo de entrega de 3 a 7 días hábiles, según tu ubicación.": "Delivery takes 3 to 7 business days, depending on your location.",
    "Crear oportunidades sostenibles para las comunidades más alejadas del Perú, preservando sus técnicas artesanales ancestrales y diseñando piezas audaces y duraderas que inspiren a las mujeres a vivir con confianza y propósito.": "To create lasting opportunities for remote Peruvian communities by preserving traditional craftsmanship and designing bold, timeless pieces that inspire women to move through the world with confidence and purpose.",
    "Inspirar a una generación de mujeres que vivan con propósito, conectadas con la naturaleza, orgullosas de sus raíces y sin miedo a ser auténticas.": "To inspire a generation of women who move through the world with purpose, connected to nature, proud of their roots and unafraid to be wild.",
    "Nos encanta ser parte de esos momentos especiales. Por eso, diseñamos ropas de baño a pedido.": "We love being part of those special moments, which is why we design swimwear to order.",
    "Tenemos experiencia creando conjuntos exclusivos para novias, despedidas de soltera, lunas de miel, viajes en familia o con amigas, así como piezas coordinadas para mamá e hija.": "We have experience creating exclusive sets for brides, bachelorettes, honeymoons, family trips and trips with friends, as well as coordinated pieces for mothers and daughters.",
    "Descubre nuestras opciones para pedidos grupales y diseños personalizados.": "Get in touch to explore group orders, special requests, and exclusive arrangements for your group.",
    "¿Te gustaría tener Tigrilo en tu tienda?": "Interested in carrying Tigrilo Swim?",
    "Buscamos boutiques y tiendas multimarca que compartan nuestra pasión por el diseño, la naturaleza y el talento de las artesanas peruanas.": "We'd love to hear from boutiques and retailers who share our passion for design, nature and the talent of Peruvian artisans.",
    "Escríbenos para conocer nuestras colecciones, precios al por mayor y condiciones de venta, o para compartirnos tu propuesta comercial.": "Write to us to learn about our collections, wholesale prices and terms of sale, or to share your business proposal.",
    "Fotos de mis primeras visitas a Pucallpa": "Photos from my first visits to Pucallpa",
    "Ventas al por mayor y colaboraciones": "Wholesale & partnerships",
    "Estamos aquí para ayudarte. Encuentra el canal adecuado para tu consulta.": "We'd love to hear from you. Whether you have a question about an order, are planning a group getaway, or would like to explore a wholesale partnership, we're here to help.",
    "Para consultas sobre productos, tallas, envíos y pedidos.": "Questions about sizing, products, shipping, or an existing order? We're happy to assist.",
    "Pedidos grupales y especiales": "Group & custom orders",
    "¿Planeas un viaje o una celebración en grupo?": "Planning a getaway, celebration, or group trip?",
    "Lima Metropolitana": "Metropolitan Lima", "Resto del Perú": "Rest of Peru",
    "Envío gratuito a Magdalena, Miraflores, San Isidro, Chorrillos, Barranco, Surco, San Borja y La Molina.": "Free shipping to Magdalena, Miraflores, San Isidro, Chorrillos, Barranco, Surco, San Borja and La Molina.",
    "No se aceptan cambios ni devoluciones. Sin embargo, podemos evaluar solicitudes especiales caso por caso, previa coordinación con nuestro equipo.": "We do not accept exchanges or returns. However, we can review special requests case by case, once coordinated with our team.",
    "Para ser consideradas, las prendas deben conservar sus protectores higiénicos y etiquetas originales intactos, y no haber sido usadas.": "To be considered, pieces must keep their hygiene liners and original tags intact, and must not have been worn.",
    "Envío gratis a 8 distritos de Lima": "Free shipping to 8 districts of Lima",
    "Envío gratis a 8 distritos de Lima. Al resto del Perú, S/ 15.": "Free shipping to 8 districts of Lima. S/ 15 to the rest of Peru.",
    "Envío gratis a 8 distritos de Lima y S/ 15 al resto del Perú.": "Free shipping to 8 districts of Lima and S/ 15 to the rest of Peru.",
    "Envío gratis a 8 distritos de Lima y S/ 15 al resto del Perú. La guía de tallas está junto a cada pieza.": "Free shipping to 8 districts of Lima and S/ 15 to the rest of Peru. The size guide is next to each piece.",
    "Preventa: se envía unas tres semanas después del pedido. Envío gratis a 8 distritos de Lima y S/ 15 al resto del Perú. La guía de tallas está junto a cada pieza.": "Pre-order: ships about three weeks after you order. Free shipping to 8 districts of Lima and S/ 15 to the rest of Peru. The size guide is next to each piece.",
    "Preventa: se envía unas tres semanas después del pedido. Envío gratis a 8 distritos de Lima y S/ 15 al resto del Perú.": "Pre-order: ships about three weeks after you order. Free shipping to 8 districts of Lima and S/ 15 to the rest of Peru.",
    /* v2.19. Contacto and Envíos y cambios: her own English texts, from her store */
    "Artículos, reseñas y prensa sobre Tigrilo.": "Articles, reviews and press about Tigrilo.",
    "Artículos": "Articles",
    "Reseñas": "Reviews",
    "Prensa": "Press",
    "La primera colección de Sucy como diseñadora independiente.": "Sucy's first collection as an independent designer.",
    "La Tigrila, por Isabella Ibañez De La Puente.": "La Tigrila, by Isabella Ibañez De La Puente.",
    "Tigrilo en la revista Asia Sur.": "Tigrilo in Asia Sur magazine.",
    "El universo consciente de Tigrilo Swim.": "The conscious universe of Tigrilo Swim.",
    "Las fotos de Hoja Nueva en dos hoteles de Inkaterra.": "The Hoja Nueva photos at two Inkaterra hotels.",
    "Tigrilo en la edición de septiembre de British Vogue.": "Tigrilo in British Vogue's September issue.",
    "El prelanzamiento de Hoja Nueva en East Hampton.": "The Hoja Nueva pre-launch in East Hampton.",
    "Tigrilo en la edición de agosto de British Vogue.": "Tigrilo in British Vogue's August issue.",
    "Tigrilo en la edición de julio de British Vogue.": "Tigrilo in British Vogue's July issue.",
    "Contacto": "Contact",
    "Atención al cliente": "Customer service",
    "Atendemos de lunes a viernes, de 9 a. m. a 5 p. m. (hora ET), excepto feriados. Respondemos tu correo en 24 a 48 horas hábiles.": "Our customer experience team is available Monday to Friday, 9AM to 5PM ET (excluding public holidays). We'll get back to your email within 24-48 business hours.",
    "Escríbenos": "Write to us",
    "Motivo": "Reason",
    "Nombre": "Name",
    "Correo": "Email",
    "Teléfono": "Phone",
    "Mensaje": "Message",
    "Enviar": "Send",
    "Envíos internacionales": "International shipping",
    "Envío estándar gratis en todos los pedidos, con courier y número de seguimiento. Preparamos tu pedido en 1 a 2 días hábiles y llega en unos 10 días hábiles.": "Free standard shipping on all orders, via a trusted courier with tracking. Orders are processed within 1-2 business days, with estimated delivery in 10 business days.",
    "Envío exprés con DHL por US$ 70. Llega en unos 3 días hábiles después de preparar el pedido.": "Expedited shipping via DHL for a flat rate of $70. Delivery typically takes 3 business days after processing.",
    "No pagas aduanas ni impuestos de importación al recibirlo. Nosotros nos encargamos.": "No additional customs fees or import duties will be charged upon delivery. We handle them on our end.",
    "Preventa": "Pre-orders",
    "Algunas piezas salen en preventa porque son producciones limitadas o próximos lanzamientos. La fecha estimada de llegada está en la descripción de cada producto.": "Some items may be listed as pre-orders due to limited production runs or upcoming launches. Each product states the estimated arrival window in its description.",
    "Cambios y devoluciones": "Exchanges and returns",
    "¿Tienes una duda?": "Any questions?",
    "Escríbenos y te ayudamos.": "Reach out, we're here to help.",
    "Ir a Contacto": "Go to Contact",
    "Gracias. Así te llegaría su mensaje.": "Thank you. This is how the message would reach you.",
    'Envíos a todo el Perú': 'Shipping across Peru', 'Envío gratis en Lima': 'Free shipping in Lima', 'Regístrate y recibe 10% OFF en tu primera compra': 'Sign up and get 10% OFF your first order',
    'Mujer': 'Women', 'Bikinis': 'Bikinis', 'Enteras': 'One-pieces', 'Arma tu bikini': 'Build your bikini', 'Ropa': 'Clothing', 'Pronto': 'Soon', 'Hombre': 'Men', 'Accesorios': 'Accessories',
    'Pareos': 'Sarongs', 'Calzado': 'Footwear', 'Carteras': 'Bags', 'Para aventuras': 'For adventures', 'Selección Tigrilo': 'Tigrilo picks', 'Colecciones': 'Collections', 'Historia': 'Our story', 'Collabs': 'Collabs',
    'Telas recicladas': 'Recycled fabrics', 'Producción ética': 'Ethical production', 'Liderado por mujeres': 'Women-led', 'Detalles hechos a mano': 'Handmade details',
    'Inspirado en los colores del Perú.': 'Inspired by the colours of Peru.', 'Todos nuestros bikinis están hechos con materiales reciclados y confeccionados por mujeres en Perú.': 'All our bikinis are made from recycled materials and sewn by women in Peru.',
    'Ver bikinis': 'Shop bikinis', 'Comprar Hoja Nueva': 'Shop Hoja Nueva', 'Video de campaña': 'Campaign video', 'Inspirado en la Amazonía.': 'Inspired by the Amazon.', 'Diseñado para protegerla.': 'Designed to protect it.',
    'Lo nuevo · Cacao Sunset': 'New in · Cacao Sunset', 'Compra el set por estampado.': 'Shop the set by print.', 'Ver la colección': 'See the collection',
    'El top y el bottom van por separado. Elige forma y talla de cada pieza.': 'Top and bottom are sold separately. Choose the style and size of each piece.', 'Abrir en página completa': 'Open full page',
    'Producto': 'Product', 'En modelo': 'On model', 'Reversible': 'Reversible', 'Guía de tallas': 'Size guide', 'Agregar el set': 'Add the set', 'Agregar a la bolsa': 'Add to bag', 'Ver la ficha completa': 'See full details',
    'Cada una pinta una parte del Perú y de la Amazonía.': 'Each one paints a part of Peru and the Amazon.', 'Ver todas las colecciones': 'See all collections',
    'Video · Artesanas Shipibo-Konibo': 'Video · Shipibo-Konibo artisans', 'Nuestra historia': 'Our story', 'Sin ellas este sueño no sería posible.': 'Without them this dream would not be possible.', 'Conocer la historia': 'Read our story',
    'Así lo usan': 'How you wear it', 'Regístrate y recibe 10% OFF': 'Sign up and get 10% OFF', 'en tu primera compra': 'your first order', 'Colecciones nuevas e historias del estudio.': 'New collections and stories from the studio.', 'Suscribirme': 'Subscribe',
    'Tienda': 'Shop', 'Ayuda': 'Help', 'Envíos y cambios': 'Shipping and exchanges', 'Contacto y WhatsApp': 'Contact and WhatsApp', 'Notas del estudio': 'Studio notes', 'Dónde encontrarnos': 'Where to find us',
    'Tu bolsa': 'Your bag', 'Tu bolsa está vacía.': 'Your bag is empty.', 'Aquí va tu video.': 'Your video goes here.', 'Se carga solo cuando lo tocan.': 'It loads only when tapped.',
    'Todos los estampados, cada uno con su foto en modelo. Filtra por pieza, estilo o color.': 'Every print, each with its photo on model. Filter by piece, style or colour.',
    'Todo': 'All', 'Tops': 'Tops', 'Bottoms': 'Bottoms', 'Estilo': 'Style', 'Todos los estilos': 'All styles', 'Color': 'Colour', 'Todos los colores': 'All colours', 'Quitar filtros': 'Clear filters', 'Ver más estampados': 'See more prints', 'Agregar rápido': 'Quick add',
    'Verde': 'Green', 'Azul': 'Blue', 'Turquesa': 'Turquoise', 'Rosa': 'Pink', 'Naranja': 'Orange', 'Amarillo': 'Yellow', 'Rojo': 'Red', 'Vino': 'Wine', 'Tierra': 'Earth', 'Blanco': 'White',
    'Ropas de baño enteras de todas las colecciones.': 'One-piece swimsuits from every collection.',
    'Elige el estampado y combina el top y el bottom que quieras, cada uno en su talla.': 'Choose the print and combine any top and bottom, each in its own size.', 'Elige el estampado': 'Choose the print', 'Cambia el modelo o el estampado con las flechas': 'Change the style or the print with the arrows', 'Elige la talla de cada pieza': 'Choose the size of each piece',
    'Colaboraciones': 'Shipibo-Konibo', 'Shipibo - Konibo': 'collaborations', 'Botellas Recicladas': 'Recycled bottles', 'POR CADA BIKINI': 'PER BIKINI', 'Conservación': 'Conservation', 'Compromiso con': 'Commitment to', 'la Amazonía': 'the Amazon', 'Carito, fundadora': 'Carito, founder',
    'Misión': 'Mission', 'Visión': 'Vision', 'Alianzas creativas': 'Creative partnerships', 'Ver las collabs': 'See the collabs', 'Ver todas': 'See all', 'Ver los shorts': 'See the shorts',
    'Shorts reversibles, junto a Adventure Seeker.': 'Reversible shorts, with Adventure Seeker.', 'La historia de Hombre': 'The story of Men', 'Shorts reversibles': 'Reversible shorts',
    'Hecho en Perú': 'Made in Peru', 'Detalles': 'Details', 'Tela y cuidado': 'Fabric and care', 'Hecho a mano': 'Handmade', 'Para el mar': 'For the sea', 'Completa el look': 'Complete the look',
    'Un bikini equivale a unas 8 botellas recicladas.': 'One bikini is about 8 recycled bottles.', 'Confeccionado por mujeres en Perú.': 'Sewn by women in Peru.', 'Kené y mostacillas de artesanas Shipibo-Konibo.': 'Kené and beadwork by Shipibo-Konibo artisans.', 'Protección UV. Resiste el cloro y el agua de mar.': 'UV protection. Resists chlorine and sea water.',
    'Quitar': 'Remove', 'Te puede servir': 'You may also like', 'Pareo': 'Sarong', 'Completa tu look': 'Complete your look', 'Subtotal': 'Subtotal', 'Total': 'Total', 'Ir a pagar': 'Checkout',
    'Envío gratis en Lima. En otras ciudades se calcula con tu dirección al pagar.': 'Free shipping in Lima. Other cities are calculated with your address at checkout.',
    'Envíos a todo el Perú. Gratis en Lima. La guía de tallas está junto a cada pieza.': 'Shipping across Peru. Free in Lima. The size guide is next to each piece.',
    'Elige al menos una pieza': 'Choose at least one piece',
    'Tigrilo Swim · Perú': 'Tigrilo Swim · Peru', 'Aquí va tu misión.': 'Your mission goes here.', 'Aquí va tu visión.': 'Your vision goes here.', 'Creemos en crear con propósito.': 'We believe in creating with purpose.',
    'Cada colección pinta una parte de la Amazonía y del Perú. Las anteriores siguen a la venta mientras queden piezas.': 'Each collection paints a part of the Amazon and Peru. Earlier ones stay on sale while pieces last.',
    'Hecho con fibras recicladas': 'Made with recycled fibres', 'Flores de mostacilla hechas a mano en las tiras': 'Handmade beaded flowers on the straps', 'Reversible: dos colores en una sola pieza': 'Reversible: two colours in one piece',
    'Tela de fibras recicladas, suave y elástica.': 'Soft, stretchy recycled-fibre fabric.', 'Enjuagar con agua fría después de usar. Lavar a mano y secar a la sombra.': 'Rinse in cold water after wearing. Hand wash and dry in the shade.',
    'Protección UV': 'UV protection', 'Resistente al cloro y al agua de mar': 'Resists chlorine and sea water', 'Una parte de cada venta apoya a Hoja Nueva': 'Part of every sale supports Hoja Nueva',
    'Tiras regulables': 'Adjustable straps', 'Copas removibles': 'Removable cups', 'Mostacillas hechas a mano por artesanas Shipibo-Konibo': 'Beadwork handmade by Shipibo-Konibo artisans', 'Un bikini equivale a unas 8 botellas recicladas': 'One bikini is about 8 recycled bottles',
    '@Menú': 'Menu', '@Buscar': 'Search', '@Bolsa': 'Bag', '@Ver el otro lado': 'See the other side', '@Anterior': 'Previous', '@Siguiente': 'Next', '@Tu correo': 'Your email', '@Cerrar': 'Close', '@Cerrar video': 'Close video', '@Pieza': 'Piece', '@Talla': 'Size', '@Quitar uno': 'Remove one', '@Agregar uno': 'Add one', '@Ver foto': 'See photo', '@Colecciones': 'Collections', '@Foto del otro lado en camino': 'Photo of the other side coming soon'
  };
  /* 2026-12-22: every text of the site. The long ones are our translation, as an example, until Carito sends hers */
  Object.assign(D, {
    "Artesanas Shipibo-Konibo": "Shipibo-Konibo artisans",
    "Conoce la historia": "Discover the story",
    "Colaboramos con artesanas Shipibo-Konibo para transformar el arte ancestral en piezas audaces y duraderas.": "We work with Shipibo-Konibo artisans to turn ancestral art into bold, lasting pieces.",
    "Leer más": "Read more",
    "Quiero mi 10% OFF": "Get my 10% OFF",
    "@Bikini Valentina, colección Cacao": "Valentina bikini, Cacao collection",
    "@Bikini Hoja Nueva junto al río": "Hoja Nueva bikini by the river",
    "Inspirada en el cacao: sus colores vibrantes, sus texturas y sus flores delicadas.": "Inspired by cacao: its vibrant colours, its textures and its delicate flowers.",
    "Hecha junto a Hoja Nueva, que rescata y protege la fauna de la Amazonía en Madre de Dios.": "Made with Hoja Nueva, which rescues and protects Amazon wildlife in Madre de Dios.",
    "El top y el bottom en una sola página, cada uno en su talla.": "The top and the bottom on one page, each in its own size.",
    "Armar el set": "Build the set",
    "Inspirada en la belleza y la libertad de las mariposas. Bordados a mano y telas recicladas.": "Inspired by the beauty and freedom of butterflies. Hand embroidery and recycled fabrics.",
    "La naturaleza encuentra su expresión en infinitas formas, colores y texturas. El cacao, con sus tonalidades vibrantes, superficies irregulares y flores delicadas, revela una belleza que habita tanto en lo exuberante como en lo sutil.": "Nature expresses itself in infinite shapes, colours and textures. Cacao, with its vibrant tones, uneven surfaces and delicate flowers, reveals a beauty that lives in the exuberant as much as in the subtle.",
    "Esta colección toma inspiración de ese universo para explorar la feminidad en todas sus expresiones: fuerte y delicada, espontánea y cambiante, única e imperfecta. Una interpretación de la naturaleza a través del diseño, donde las formas orgánicas, los contrastes y las texturas celebran la belleza de ser y expresarse libremente.": "This collection draws on that universe to explore femininity in all its expressions: strong and delicate, spontaneous and changing, unique and imperfect. An interpretation of nature through design, where organic shapes, contrasts and textures celebrate the beauty of being and expressing yourself freely.",
    "Una colaboración con Hoja Nueva, organización de conservación que rescata, rehabilita y reintegra a su hábitat natural animales víctimas del tráfico ilegal en Madre de Dios. Los estampados cuentan una historia de resiliencia y libertad: las rosetas del tigrillo se entrelazan con hojas y líneas que evocan jaulas y se transforman en formas orgánicas, simbolizando el regreso a la vida silvestre. Cada bikini lleva el nombre de un felino del santuario. Los amarres incorporan mostacillas del colectivo Menin Yaby de Cantagallo.": "A collaboration with Hoja Nueva, a conservation organisation that rescues and rehabilitates animals taken by illegal trafficking in Madre de Dios and returns them to their natural habitat. The prints tell a story of resilience and freedom: the tigrillo's rosettes weave through leaves and lines that recall cages and turn into organic shapes, a symbol of the return to the wild. Each bikini is named after a cat from the sanctuary. The ties carry beadwork by the Menin Yaby collective of Cantagallo.",
    "Dedicada a las amigas del alma, que recuerdan la inmensa diversidad de mariposas que existen en el mundo: todas con colores y formas distintas, cada una bella a su manera. Estampados de alas de mariposa y peces amazónicos, y tres Kené de la artesana Shipibo Jovita Maynas: Tamara, Nina y Kai.": "Dedicated to soul friends, who recall the immense diversity of butterflies in the world: all with different colours and shapes, each beautiful in its own way. Prints of butterfly wings and Amazon fish, and three Kené designs by Shipibo artisan Jovita Maynas: Tamara, Nina and Kai.",
    "Un homenaje al folklore y al color peruano, de vuelta a las raíces de la infancia. La paleta sale de los colores más vibrantes de la costa, la sierra y la selva. Fue la primera colección con fotos de producto sin modelo.": "A tribute to Peruvian folklore and colour, back to the roots of childhood. The palette comes from the most vibrant colours of the coast, the highlands and the jungle. It was the first collection with product photos without a model.",
    "Un homenaje al folklore y al color peruano.": "A tribute to Peruvian folklore and colour.",
    "Shorts reversibles hechos con Adventure Seeker, para moverse dentro y fuera del agua. Poliéster reciclado de botellas PET, secado rápido y certificado OEKO-TEX. Cada uno cuenta un lugar del Perú, del Huascarán a la corriente de Humboldt.": "Reversible shorts made with Adventure Seeker, to move in and out of the water. Recycled polyester from PET bottles, quick drying and OEKO-TEX certified. Each one tells of a place in Peru, from Huascarán to the Humboldt Current.",
    "Vestidos, tops y bottoms para después del mar.": "Dresses, tops and bottoms for after the sea.",
    "Vestidos": "Dresses",
    "Para la playa y la ciudad.": "For the beach and the city.",
    "Próximamente": "Coming soon",
    "Para combinar con tus bikinis.": "To match your bikinis.",
    "Faldas, shorts y pantalones.": "Skirts, shorts and trousers.",
    "Mientras tanto:": "In the meantime:",
    "Ver hombre": "Shop men",
    "Lo que completa el look, del pareo a lo que llevas a la selva.": "What completes the look, from the sarong to what you take to the jungle.",
    "Dale un toque especial a tu look de verano con pareos únicos, diseñados en colaboración con artistas peruanos.": "Give your summer look a special touch with one-of-a-kind sarongs, designed with Peruvian artists.",
    "Sandalias y más.": "Sandals and more.",
    "Para la playa.": "For the beach.",
    "Accesorios versátiles y funcionales, pensados para acompañarte dentro y fuera del agua.": "Versatile, functional accessories, made to go with you in and out of the water.",
    "Elegidos por Tigrilo": "Chosen by Tigrilo",
    "Una selección curada de accesorios, objetos y piezas especiales de artistas, artesanas y marcas que admiramos, inspiradas en nuestra cultura y naturaleza.": "A curated selection of accessories, objects and special pieces by artists, artisans and brands we admire, inspired by our culture and nature.",
    "Productos que diseñamos junto a otras marcas. Cada uno vive en su categoría y lleva el nombre de la collab.": "Products we design with other brands. Each one lives in its category and carries the name of the collab.",
    "Shorts de baño para hombre · A la venta": "Swim shorts for men · On sale now",
    "Shorts reversibles hechos con la marca de aventura Adventure Seeker. Cada uno cuenta un lugar del Perú, del Huascarán a la corriente de Humboldt.": "Reversible shorts made with the adventure brand Adventure Seeker. Each one tells of a place in Peru, from Huascarán to the Humboldt Current.",
    "Pareos y prendas tejidas · Próximamente": "Sarongs and knitwear · Coming soon",
    "Pareos y piezas tejidas diseñados en conjunto. Viven en Accesorios, junto a los demás pareos, con su nombre en cada producto.": "Sarongs and knitted pieces designed together. They live in Accessories, next to the other sarongs, with their name on each product.",
    "Fotos en camino": "Photos on the way",
    "Pareos y chocolates · Próximamente": "Sarongs and chocolates · Coming soon",
    "Un pareo y chocolates hechos en conjunto. Para San Valentín y el Día de la Madre, el bikini puede ir con su chocolate.": "A sarong and chocolates made together. For Valentine's Day and Mother's Day, the bikini can come with its chocolate.",
    "Pareo Tigrilo × Fringe Mod": "Tigrilo × Fringe Mod sarong",
    "Las mujeres detrás de Tigrilo": "The women behind Tigrilo",
    "Cada mujer tiene una historia": "Every woman has a story",
    "Sus manos. Sus raíces. Su talento.": "Their hands. Their roots. Their talent.",
    "Conoce su historia": "Discover her story",
    "Creciendo juntas": "Growing together",
    "mujeres artesanas": "women artisans",
    "Conoce a Carito": "Meet Carito",
    "Cómo se cruzaron nuestros caminos": "How our paths crossed",
    "Con amor, Carito.": "With love, Carito.",
    "Colaboramos con marcas y proyectos que comparten nuestra admiración por la naturaleza, el valor de nuestra cultura y el espíritu de exploración.": "We work with brands and projects that share our admiration for nature, the value of our culture and the spirit of exploration.",
    "Descubre nuestras colaboraciones con Lovie Chocolate, Fringe Mod, Hoja Nueva y Adventure Seeker.": "Discover our collaborations with Lovie Chocolate, Fringe Mod, Hoja Nueva and Adventure Seeker.",
    "Pintado a mano con tinta natural de caoba.": "Hand painted with natural mahogany dye.",
    "Kené con Jovita Maynas": "Kené with Jovita Maynas",
    "Cómo nace un estampado en Pucallpa.": "How a print is born in Pucallpa.",
    "Cada traje de baño apoya la rehabilitación de felinos silvestres.": "Every swimsuit supports the rehabilitation of wild cats.",
    "@Carito y Sucy": "Carito and Sucy",
    "Tiendas donde puedes ver y probarte Tigrilo.": "Stores where you can see and try on Tigrilo.",
    "Perú": "Peru",
    "Ver en Google Maps": "See on Google Maps",
    "Showroom privado": "Private showroom",
    "Solo con cita.": "By appointment only.",
    "Agenda tu cita por WhatsApp": "Book your visit on WhatsApp",
    "Estados Unidos": "United States",
    "/ Colección": "/ Collection",
    "Preventa: se envía unas tres semanas después del pedido. Envíos a todo el Perú. Gratis en Lima. La guía de tallas está junto a cada pieza.": "Pre-order: ships about three weeks after you order. Shipping across Peru. Free in Lima. The size guide is next to each piece.",
    "Envíos a todo el Perú. Gratis en Lima.": "Shipping across Peru. Free in Lima.",
    "Mara es parte de Hoja Nueva, la colección hecha junto a la organización que rescata y protege la fauna de la Amazonía en Madre de Dios. Las tiras terminan en mostacillas tejidas por artesanas Shipibo-Konibo.": "Mara is part of Hoja Nueva, the collection made with the organisation that rescues and protects Amazon wildlife in Madre de Dios. The straps end in beads woven by Shipibo-Konibo artisans.",
    "Inspirado en Margarita, una tigrilla ciega que vive en el santuario de Hoja Nueva, en plena Amazonía peruana. Los animales del santuario no pueden volver a la vida silvestre, pero viven rodeados de su hábitat. Cada compra apoya el rescate y la rehabilitación de felinos salvados del tráfico.": "Inspired by Margarita, a blind tigrillo who lives in the Hoja Nueva sanctuary, deep in the Peruvian Amazon. The animals in the sanctuary cannot go back to the wild, but they live surrounded by their habitat. Every purchase supports the rescue and rehabilitation of cats saved from trafficking.",
    "Kira es parte de Hoja Nueva. Una parte de cada venta apoya el rescate, la rehabilitación y la liberación de fauna silvestre en la Amazonía. Las tiras terminan en mostacillas tejidas por artesanas Shipibo-Konibo.": "Kira is part of Hoja Nueva. Part of every sale supports the rescue, rehabilitation and release of wildlife in the Amazon. The straps end in beads woven by Shipibo-Konibo artisans.",
    "Azura es parte de Hoja Nueva. Las tiras se ajustan o se quitan para usarlo como strapless. Terminaciones con mostacillas tejidas por artesanas Shipibo-Konibo.": "Azura is part of Hoja Nueva. The straps adjust, or come off to wear it strapless. Finished with beads woven by Shipibo-Konibo artisans.",
    "Sami significa felicidad y buena fortuna en quechua. Un verde palmera vibrante, pensado para los días de sol.": "Sami means happiness and good fortune in Quechua. A vibrant palm green, made for sunny days.",
    "Kusi, en quechua, es una alegría que nace de adentro y no depende de nada externo. Un estampado sobrio y elegante.": "Kusi, in Quechua, is a joy that comes from within and depends on nothing outside. An understated, elegant print.",
    "Illari significa amanecer o nuevo comienzo en quechua. Sus tonos cálidos vienen de los atardeceres.": "Illari means dawn or new beginning in Quechua. Its warm tones come from sunsets.",
    "Inspirado en las flores de primavera y en las alas de las mariposas. Tonos lila y naranja de atardecer.": "Inspired by spring flowers and butterfly wings. Lilac and sunset orange tones.",
    "Inspirado en la armonía entre el agua y la tierra. Fuerza en lo delicado.": "Inspired by the harmony between water and earth. Strength in the delicate.",
    "Inspirado en el cielo azul y en el azul profundo del Pacífico. Estampado orgánico de mariposas y peces amazónicos.": "Inspired by the blue sky and the deep blue of the Pacific. An organic print of butterflies and Amazon fish.",
    "Nahla significa agua y reina. Verde esmeralda con estampado de mariposas y peces amazónicos.": "Nahla means water and queen. Emerald green with a print of butterflies and Amazon fish.",
    "Tamara significa palmera datilera, símbolo de resistencia. Lleva un Xao-Kené tradicional diseñado por la artesana Shipibo Jovita Maynas.": "Tamara means date palm, a symbol of resilience. It carries a traditional Xao-Kené designed by Shipibo artisan Jovita Maynas.",
    "Nina significa fuego en quechua. Degradé naranja y lila, con un Kené tradicional de Jovita Maynas y mostacillas hechas a mano por artesanas Shipibo en Lima.": "Nina means fire in Quechua. An orange and lilac gradient, with a traditional Kené by Jovita Maynas and beads handmade by Shipibo artisans in Lima.",
    "Kai es mar, concha y sauce en distintas culturas. Tonos agua y café, con un Kené tradicional de Jovita Maynas.": "Kai is sea, shell and willow in different cultures. Aqua and coffee tones, with a traditional Kené by Jovita Maynas.",
    "Inspirado en la biodiversidad marina del Perú. Turquesa intenso.": "Inspired by Peru's marine biodiversity. Intense turquoise.",
    "Inti es el sol en quechua. Amarillo que brilla con la luz.": "Inti is the sun in Quechua. A yellow that glows in the light.",
    "Rosa fresa, hecho con fibras recicladas por mujeres en Perú, para mujeres.": "Strawberry pink, made with recycled fibres by women in Peru, for women.",
    "Colores inspirados en los Andes del Perú, de la cumbre a la orilla.": "Colours inspired by the Andes of Peru, from the summit to the shore.",
    "El momento en que el día exhala: el movimiento baja, la luz se suaviza y el mar lo refleja todo.": "The moment the day exhales: movement slows, the light softens and the sea reflects it all.",
    "Verde militar como el equipo de los exploradores amazónicos. Al reverso, lila y serpientes que siguen el ritmo de la selva.": "Army green like the gear of Amazon explorers. On the other side, lilac and snakes that follow the rhythm of the jungle.",
    "Inspirado en la corriente de Humboldt, frente a la costa peruana. Azules intensos de un mar frío y lleno de vida.": "Inspired by the Humboldt Current, off the coast of Peru. The deep blues of a cold sea full of life.",
    "Amarillo de montañista de los 80 y azul glaciar de las lagunas de la Cordillera Blanca, con las curvas de nivel del Huascarán.": "80s mountaineer yellow and the glacier blue of the Cordillera Blanca lakes, with the contour lines of Huascarán.",
    "Se usa también sin tiras": "Can also be worn strapless",
    "Se amarra adelante para ajustarlo": "Ties at the front to adjust the fit",
    "Nudo en la cintura": "Knot at the waist",
    "Corte cheeky atrás": "Cheeky cut at the back",
    "Estación de color: Primavera brillante.": "Colour season: Bright Spring.",
    "Estación de color: Otoño puro.": "Colour season: True Autumn.",
    "Estación de color: Primavera pura.": "Colour season: True Spring.",
    "Estación de color: Otoño puro, Otoño suave.": "Colour season: True Autumn, Soft Autumn.",
    "Estación de color: Otoño puro, Otoño suave, Primavera pura.": "Colour season: True Autumn, Soft Autumn, True Spring.",
    "Otros shorts": "Other shorts",
    "Secado rápido": "Quick drying",
    "Elasticidad en cuatro direcciones": "Four-way stretch",
    "Acabado repelente al agua": "Water-repellent finish",
    "Certificado OEKO-TEX Standard 100": "OEKO-TEX Standard 100 certified",
    "96% poliéster reciclado de botellas PET, 4% Lycra.": "96% recycled polyester from PET bottles, 4% Lycra.",
    "Poliéster reciclado": "Recycled polyester",
    "96% de botellas PET y 4% Lycra.": "96% from PET bottles and 4% Lycra.",
    "Tela con certificado Standard 100.": "Fabric with Standard 100 certification.",
    "Dos shorts en uno.": "Two shorts in one.",
    "Junto a Adventure Seeker.": "With Adventure Seeker.",
    "Otros shorts de la colección.": "Other shorts from the collection.",
    "Medidas del cuerpo en centímetros.": "Body measurements in centimetres.",
    "Talla": "Size",
    "Busto": "Bust",
    "Bajo busto": "Underbust",
    "Cintura": "Waist",
    "Cadera": "Hip",
    "Mide el busto en la parte más llena y el bajo busto justo debajo, con la cinta paralela al piso.": "Measure the bust at its fullest part and the underbust right below it, with the tape parallel to the floor.",
    "Mide la cintura en la parte más angosta y la cadera en la parte más ancha.": "Measure the waist at its narrowest part and the hip at its widest part.",
    "Mide el busto en la parte más llena, la cintura en la más angosta y la cadera en la más ancha.": "Measure the bust at its fullest part, the waist at its narrowest and the hip at its widest.",
    "Mide la cintura donde usas el short.": "Measure your waist where you wear the shorts.",
    "Medidas de ejemplo hasta tener la tabla de Tigrilo.": "Example measurements until we have Tigrilo's own chart.",
    "Short reversible": "Reversible short",
    "Ver todas las tablas": "See all size charts",
    "Ya puedes editar tus tablas": "You can now edit your charts", "Este enlace de edición no es válido": "This editing link is not valid", "Edición cerrada en este equipo": "Editing closed on this device",
    "Estás editando con tu enlace privado. Nadie más ve estos botones.": "You are editing with your private link. No one else sees these buttons.", "Cerrar edición en este equipo": "Close editing on this device",
    "Aquí van los detalles de esta pieza.": "Details of this piece go here.",
    "Editar": "Edit", "Quitar": "Remove", "Guardar": "Save", "Cancelar": "Cancel", "+ Talla": "+ Size", "+ Medida": "+ Measurement", "+ Agregar modelo": "+ Add a model",
    "Tabla guardada": "Chart saved", "Modelo quitado": "Model removed", "Ponle nombre a cada medida": "Name every measurement", "Agrega al menos una talla": "Add at least one size", "Foto con modelo en camino": "Photo on model coming soon",
    "Editar es para completar tus medidas en esta muestra. Tus clientas no verán esos botones.": "Edit is for filling in your measurements in this preview. Your customers will not see those buttons.",
    "Piezas sueltas": "Single pieces",
    "Agregar": "Add",
    "No hay piezas con esos filtros.": "No pieces match those filters.",
    "Ver más piezas": "See more pieces",
    "Otro estampado para él": "Another print for him",
    "Selva": "Jungle",
    "Bloqueador y repelente": "Sunscreen and repellent",
    "Avísame": "Notify me",
    "Gracias. Así llegaría tu código de 10% OFF.": "Thank you. This is how your 10% OFF code would arrive.",
    "Gracias. Así avisaría el lanzamiento.": "Thank you. This is how the launch notice would arrive.",
    "Aquí sigue el checkout de Shopify.": "The Shopify checkout comes next."
  });
  /* capitalised shape names (filters and pills) */
  Object.entries(SHAPE).forEach(([es, en]) => { D[es[0].toUpperCase() + es.slice(1)] = en; });
  const NAME = /\b(Top|Bottom|Entero) (triángulo|clásico|amarrable|bandeau|sleek|recogido|deportivo|full|con nudo|un hombro|sostén|tiro alto|cheeky) ([A-ZÁÉÍÓÚ][\wáéíóúñ]*(?: [A-ZÁÉÍÓÚ][\wáéíóúñ]*)*)/g;
  const names = t => t.replace(NAME, (m, k, sh, pn) => `${pn} ${SHAPE[sh]} ${KINDEN[k]}`).replace(/\bShort reversible ([A-Z][\w ]*[\w])/g, '$1 Reversible Short');
  const RULES = [
    [/^(Artículo|Reseña|Prensa) · (\w+) (\d{4})$/, (m, k, mo, y) => `${{ 'Artículo': 'Article', 'Reseña': 'Review', Prensa: 'Press' }[k]} · ${{ Ene: 'Jan', Ago: 'Aug', Abr: 'Apr', Set: 'Sep', Dic: 'Dec' }[mo] || mo} ${y}`],
    [/^(\d+) a (\d+)$/, (m, a, b) => `${a} to ${b}`],
    [/^(.+) · ((?:S\/|US\$) \d+)$/, (m, a, b) => `${tr(a) || a} · ${b}`],
    [/^(\d+) piezas? · desde (.+)$/, (m, n, p) => `${n} ${n === '1' ? 'piece' : 'pieces'} · from ${p}`],
    [/^(\d+) piezas?( ·)?$/, (m, n, d) => `${n} ${n === '1' ? 'piece' : 'pieces'}${d || ''}`],
    [/^Total \((\d+) piezas?\)$/, (m, n) => `Total (${n} ${n === '1' ? 'piece' : 'pieces'})`],
    [/^Viendo (\d+) de (\d+) (estampados?|piezas?)$/, (m, a, b, w) => `Showing ${a} of ${b} ${w.startsWith('estampado') ? 'prints' : 'pieces'}`],
    [/^Colección (.+?) · (SS\d+)$/, (m, c, ss) => `${c} Collection · ${ss}`],
    [/^Estampado · (.+)$/, (m, p) => `Print · ${p}`],
    [/^Estampado (.+)$/, (m, p) => `${p} print`],
    [/^Conocer la colección (.+)$/, (m, c) => `Discover the ${c} collection`],
    [/^Del mismo estampado y de la colección (.+)\.$/, (m, c) => `Same print, and more from the ${c} collection.`],
    [/^Ver todo (.+)$/, (m, c) => `See all ${c}`], [/^Ver solo (.+)$/, (m, c) => `See only ${c}`], [/^Ver (Cacao|Hoja Nueva|Mariposa|Agua Dulce|Hombre)$/, (m, c) => `See ${c}`],
    [/^(.+) · Ver el set$/, (m, c) => `${c} · See the set`], [/^(.+) · Ver el short$/, (m, c) => `${c} · See the short`],
    [/^Set (.+)$/, (m, p) => `${p} set`],
    [/^Elegir talla de (.+)$/, (m, x) => `Choose size for ${names(x)}`], [/^Incluir (.+)$/, (m, x) => `Include ${names(x)}`],
    [/^(.+), talla (\w+), agregado$/, (m, x, z) => `${names(x)}, size ${z}, added`],
    [/^Completa el set (.+)$/, (m, p) => `Complete the ${p} set`],
    [/^La historia de (.+)$/, (m, c) => `The story of ${c}`], [/^Quitar colección (.+)$/, (m, c) => `Remove ${c} collection`],
    [/^Diapositiva (\d)$/, (m, n) => `Slide ${n}`], [/^Talla cambiada a (.+)$/, (m, z) => `Size changed to ${z}`]
  ];
  const tr = (t, attr) => {
    const k = (attr ? '@' : '') + t;
    if (D[k]) return D[k];
    for (const [re, f] of RULES) if (re.test(t)) return t.replace(re, f);
    const n = names(t).replace(/Colección ([^·]+?) · (SS\d+)/g, '$1 Collection · $2');
    return n !== t ? n : null;
  };
  const LBL = { pe: ['PE', 'S/', 'Perú'], us: ['US', 'US$', 'Estados Unidos'] };
  const label = () => `${LBL[LOC][0]} · ${LBL[LOC][1]} · ${LANG.toUpperCase()}`;
  /* the pill becomes a button that opens the selector */
  $$('.cur').forEach(el => { const b = document.createElement('button'); b.className = 'cur'; b.type = 'button'; b.dataset.loc = ''; b.setAttribute('aria-haspopup', 'true'); b.textContent = label(); el.replaceWith(b); });
  const pop = document.createElement('div');
  pop.className = 'locpop'; pop.id = 'locpop'; pop.hidden = true;
  pop.innerHTML = `<b>${LANG === 'en' ? 'Country and currency' : 'País y moneda'}</b>
    ${['pe', 'us'].map(c => `<button data-setloc="${c}" class="${LOC === c ? 'on' : ''}">${LANG === 'en' && c === 'pe' ? 'Peru' : LANG === 'en' && c === 'us' ? 'United States' : LBL[c][2]} <span>${LBL[c][1]}</span></button>`).join('')}
    <b>${LANG === 'en' ? 'Language' : 'Idioma'}</b>
    ${[['es', 'Español'], ['en', 'English']].map(([l, n]) => `<button data-setlang="${l}" class="${LANG === l ? 'on' : ''}">${n}</button>`).join('')}
    ${LOC === 'us' ? `<small>${LANG === 'en' ? 'Example US$ prices.' : 'Precios en US$ de ejemplo.'}</small>` : ''}`;
  document.body.appendChild(pop);
  /* opens downward, or upward when there is no room below (phone menu) */
  const place = btn => { const r = btn.getBoundingClientRect(), h = pop.offsetHeight; pop.style.top = (r.bottom + 8 + h > innerHeight ? Math.max(8, r.top - h - 8) : r.bottom + 8) + 'px'; pop.style.left = Math.max(12, Math.min(innerWidth - 232, r.right - 220)) + 'px'; };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-loc],[data-setloc],[data-setlang]');
    if (!b) { if (!e.target.closest('#locpop')) pop.hidden = true; return; }
    if (b.hasAttribute('data-loc')) { e.stopPropagation(); pop.hidden = !pop.hidden; if (!pop.hidden) place(b); return; }
    sessionStorage.setItem('tg-cart', JSON.stringify(cart));
    if (b.dataset.setloc) localStorage.setItem('tg-loc', b.dataset.setloc);
    if (b.dataset.setlang) localStorage.setItem('tg-lang', b.dataset.setlang);
    location.reload();
  }, true);
  addEventListener('scroll', () => { pop.hidden = true; }, { passive: true });
  $$('.foot .bt span').forEach(sp => { if (/^Perú · S\/$/.test(sp.textContent.trim())) sp.textContent = `${LANG === 'en' && LOC === 'pe' ? 'Peru' : LANG === 'en' ? 'United States' : LBL[LOC][2]} · ${LBL[LOC][1]}`; });
  if (LANG !== 'en') return;
  document.documentElement.lang = 'en';
  const ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
  const fixNode = n => {
    if (n.nodeType === 3) {
      if (n.parentElement && n.parentElement.closest('#tk,#cpins')) return;
      const t = n.nodeValue.trim(); if (!t || !/[a-záéíóúñ]/i.test(t)) return;
      const e = tr(t); if (e && e !== t) n.nodeValue = n.nodeValue.replace(t, e);
      return;
    }
    if (n.nodeType !== 1 || n.closest('script,style,#cpins,#tk')) return;
    ATTRS.forEach(a => { const v = n.getAttribute && n.getAttribute(a); if (v) { const e = tr(v, true) || tr(v); if (e && e !== v) n.setAttribute(a, e); } });
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let c; while ((c = w.nextNode())) { if (c.nodeType === 3) fixNode(c); else if (!c.closest('#tk,#cpins')) ATTRS.forEach(a => { const v = c.getAttribute(a); if (v) { const e = tr(v, true) || tr(v); if (e && e !== v) c.setAttribute(a, e); } }); }
  };
  let busy = false;
  const run = muts => { if (busy) return; busy = true; muts.forEach(m => { if (m.type === 'characterData') fixNode(m.target); else m.addedNodes.forEach(fixNode); }); busy = false; };
  fixNode(document.body);
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
