import { LucideIcon, ShoppingCart, Ghost, Car, Sword, DoorOpen, Search, AlertTriangle } from 'lucide-react';

export type SceneId = 
  | 'start' 
  | 'aisle_ramen' 
  | 'strange_sound' 
  | 'encounter' 
  | 'chase_parking' 
  | 'backroom_search' 
  | 'found_weapon' 
  | 'car_escape' 
  | 'ending_good' 
  | 'ending_bad' 
  | 'ending_action'
  | 'locker_room'
  | 'atm_zone'
  | 'office_search'
  | 'ending_sacrifice'
  | 'ending_stealth'
  | 'car_escape_seat'
  | 'ending_bad_seat'
  | 'car_failed_seat'
  | 'ending_home'
  | 'butcher_shop'
  | 'ending_butcher'
  | 'cashier_desk'
  | 'ending_truck_escape'
  | 'stay_butcher'
  | 'stay_lucia'
  | 'security_entrance'
  | 'ending_security_help'
  | 'ending_exhausted'
  | 'ending_no_risk'
  | 'ending_betrayal'
  | 'home_movie'
  | 'ending_safe_purchase'
  | 'house_attack'
  | 'return_to_chedraui';

export interface Choice {
  text: string;
  nextScene: SceneId;
  requiredItem?: string;
  getItem?: string;
  price?: number;
  addMoney?: number;
  action?: () => void;
}

export interface Scene {
  id: SceneId;
  title: string;
  description: string;
  image: string;
  choices: Choice[];
  isJumpscare?: boolean;
}

export const SCENES: Record<SceneId, Scene> = {
  start: {
    id: 'start',
    title: 'Supermercado Chedraui - 11:45 PM',
    description: 'Has venido con tu amigo Juan, tu Tío Carlos, tu Tía Elena y tu hermano menor Junior al Chedraui. Las puertas automáticas de cristal se abren con un zumbido al detectar tu movimiento. Cerca de la entrada, un guardia de seguridad llamado oficial Ramírez vigila con seriedad. Marcos, el cajero, bosteza tras el mostrador.',
    image: 'https://picsum.photos/seed/supermarket_entry/1200/800?blur=1',
    choices: [
      { text: 'Hablar con Marcos (Cajero)', nextScene: 'cashier_desk' },
      { text: 'Hablar con el Oficial Ramírez (Seguridad)', nextScene: 'security_entrance' },
      { text: 'Ir al Cajero Automático', nextScene: 'atm_zone' },
      { text: 'Leer nota e ir a los pasillos', nextScene: 'aisle_ramen', getItem: 'Nota de Advertencia' },
      { text: 'Irnos ahora mismo (No arriesgarse)', nextScene: 'ending_no_risk' }
    ]
  },
  security_entrance: {
    id: 'security_entrance',
    title: 'Entrada y Seguridad',
    description: 'El oficial Ramírez te mira. "Buenas noches. Mantengan a su familia cerca, el ambiente está... extraño hoy". Notas que tiene un radio y una linterna pesada.',
    image: 'https://picsum.photos/seed/security_guard/1200/800?blur=1',
    choices: [
      { text: 'Pedirle que vigile a la familia', nextScene: 'security_entrance', getItem: 'Protección de Seguridad' },
      { text: 'Volver a la tienda', nextScene: 'start' }
    ]
  },
  cashier_desk: {
    id: 'cashier_desk',
    title: 'El Mostrador de Chedraui',
    description: 'Marcos te mira. "¿Qué van a llevar? Tenemos ramen, helados, leche, café y... bueno, vendo mi equipo de cerrajería por 400 o puedo replicar tu llave por 1000."',
    image: 'https://picsum.photos/seed/cashier/1200/800?blur=1',
    choices: [
      { text: 'Comprar Ramen ($70)', nextScene: 'cashier_desk', getItem: 'Ramen', price: 70 },
      { text: 'Comprar Helado ($70)', nextScene: 'cashier_desk', getItem: 'Helado', price: 70 },
      { text: 'Comprar Leche Lala ($49)', nextScene: 'cashier_desk', getItem: 'Leche Lala', price: 49 },
      { text: 'Comprar Café Caliente ($30)', nextScene: 'cashier_desk', getItem: 'Café', price: 30 },
      { text: 'Comprar Ganzúa Profesional ($400)', nextScene: 'cashier_desk', getItem: 'Ganzúa', price: 400 },
      { text: 'Replicar Llave del Carro ($1000)', nextScene: 'cashier_desk', getItem: 'Llaves del Chevrolet', price: 1000 },
      { text: 'Irse a casa a comer', nextScene: 'home_movie' },
      { text: 'Ir a los pasillos', nextScene: 'aisle_ramen' }
    ]
  },
  atm_zone: {
    id: 'atm_zone',
    title: 'El Cajero Automático',
    description: 'Juan y Junior te miran curiosos. Tu Tía Elena te pide que te apresures. El cajero automático también tiene una interfaz de compra conectada a la tienda.',
    image: 'https://picsum.photos/seed/atm/1200/800?blur=1',
    choices: [
      { text: 'Comprar Ramen ($70)', nextScene: 'atm_zone', getItem: 'Ramen', price: 70 },
      { text: 'Comprar Helado ($70)', nextScene: 'atm_zone', getItem: 'Helado', price: 70 },
      { text: 'Comprar Leche Lala ($49)', nextScene: 'atm_zone', getItem: 'Leche Lala', price: 49 },
      { text: 'Comprar Café Caliente ($30)', nextScene: 'atm_zone', getItem: 'Café', price: 30 },
      { text: 'Comprar Ganzúa Profesional ($400)', nextScene: 'atm_zone', getItem: 'Ganzúa', price: 400 },
      { text: 'Replicar Llave del Carro ($1000)', nextScene: 'atm_zone', getItem: 'Llaves del Chevrolet', price: 1000 },
      { text: 'Irse a casa a comer', nextScene: 'home_movie' },
      { text: 'Activar modo "Mantenimiento"', nextScene: 'aisle_ramen', getItem: 'Distracción Activa' },
      { text: 'Volver con la familia a la entrada', nextScene: 'start' }
    ]
  },
  home_movie: {
    id: 'home_movie',
    title: 'Cena en Casa',
    description: 'Logran salir del Chedraui con sus compras. Ya en la seguridad de su hogar, preparan la comida. El ambiente es cálido y tranquilo.',
    image: 'https://picsum.photos/seed/home_dinner/1200/800?blur=1',
    choices: [
      { text: 'Ver una película de terror', nextScene: 'ending_safe_purchase' },
      { text: 'Ver una comedia', nextScene: 'ending_safe_purchase' },
      { text: 'Ir a dormir', nextScene: 'ending_safe_purchase' }
    ]
  },
  ending_safe_purchase: {
    id: 'ending_safe_purchase',
    title: 'Cena Interrumpida',
    description: 'Disfrutan de su comida y una película en familia. Afuera, la noche es oscura... de repente, un golpe brutal sacude la puerta principal. El Teke Teke los ha seguido hasta casa. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/safe_home/1200/800',
    choices: [
      { text: '¡Defender la casa!', nextScene: 'house_attack' }
    ]
  },
  aisle_ramen: {
    id: 'aisle_ramen',
    title: 'Pasillo 4 - Abarrotes',
    description: 'Tío Carlos busca café, Tía Elena cuida a Junior. Lucía, una empleada del super, acomoda latas nerviosamente. "Algo anda mal", susurra. Marcos no está en el mostrador. Ves la puerta de la carnicería encadenada y la caja registradora desatendida.',
    image: 'https://picsum.photos/seed/aisle/1200/800?grayscale',
    choices: [
      { text: 'Quedarse con Lucía', nextScene: 'stay_lucia' },
      { text: 'Robar dinero de la caja (Riesgoso)', nextScene: 'aisle_ramen', addMoney: 500, getItem: 'Dinero Robado' },
      { text: 'Volver al mostrador a comprar', nextScene: 'cashier_desk' },
      { text: 'Abrir carnicería (Palanca)', nextScene: 'butcher_shop', requiredItem: 'Palanca' },
      { text: 'Pedir llaves del SEAT al Tío Carlos', nextScene: 'aisle_ramen', getItem: 'Llaves del SEAT' },
      { text: 'Recoger Palanca', nextScene: 'aisle_ramen', getItem: 'Palanca' },
      { text: 'Avanzar con todos', nextScene: 'strange_sound' }
    ]
  },
  stay_lucia: {
    id: 'stay_lucia',
    title: 'Acompañando a Lucía',
    description: 'Decides quedarte un momento con Lucía. Ella te agradece con la mirada mientras sigue acomodando latas con manos temblorosas. El silencio del Chedraui es opresivo.',
    image: 'https://picsum.photos/seed/shelf/1200/800?grayscale&blur=1',
    choices: [
      { text: 'Dejar a Lucía y seguir', nextScene: 'aisle_ramen' }
    ]
  },
  butcher_shop: {
    id: 'butcher_shop',
    title: 'La Carnicería de Chedraui',
    description: 'Logras romper las cadenas. Don Chencho, el carnicero, está escondido tras el mostrador. "¡No me hagan daño!", grita. El olor a sangre es insoportable. Ves trozos de carne fresca. "Esto servirá de carnada", dice Tío Carlos.',
    image: 'https://picsum.photos/seed/butcher/1200/800?grayscale',
    choices: [
      { text: 'Comprar Carne de Primera ($150)', nextScene: 'strange_sound', getItem: 'Carne Fresca', price: 150 },
      { text: 'Quedarse con Don Chencho', nextScene: 'stay_butcher' },
      { text: 'Recoger Carne del suelo (Gratis)', nextScene: 'strange_sound', getItem: 'Carne Fresca' }
    ]
  },
  stay_butcher: {
    id: 'stay_butcher',
    title: 'Escondido con Don Chencho',
    description: 'Te agachas junto a Don Chencho. Él murmura oraciones en voz baja. El frío de las neveras te cala los huesos. Sabes que no puedes quedarte aquí para siempre.',
    image: 'https://picsum.photos/seed/butcher_hide/1200/800?grayscale&blur=2',
    choices: [
      { text: 'Salir del escondite', nextScene: 'butcher_shop' }
    ]
  },
  strange_sound: {
    id: 'strange_sound',
    title: '¿Qué fue eso?',
    description: 'Escuchas el "Teke... Teke...". Tío Carlos y Tía Elena protegen a Junior. Juan está pálido. El cajero aparece al final del pasillo, pero algo no está bien con él...',
    image: 'https://picsum.photos/seed/dark_hallway/1200/800?blur=5',
    choices: [
      { text: '¡Correr todos al estacionamiento!', nextScene: 'chase_parking' },
      { text: 'Investigar el almacén juntos', nextScene: 'backroom_search' }
    ]
  },
  backroom_search: {
    id: 'backroom_search',
    title: 'El Almacén',
    description: 'Juan y Tía Elena vigilan la puerta mientras Tío Carlos intenta abrir la oficina. Junior llora en silencio. Ves una rejilla en el techo.',
    image: 'https://picsum.photos/seed/warehouse/1200/800?grayscale',
    choices: [
      { text: 'Forzar casillero (Palanca)', nextScene: 'locker_room', requiredItem: 'Palanca' },
      { text: 'Subir al techo y esconderse', nextScene: 'ending_stealth' },
      { text: 'Forzar oficina (Palanca)', nextScene: 'office_search', requiredItem: 'Palanca' },
      { text: 'Buscar armas en cajas', nextScene: 'found_weapon' },
      { text: 'Salir al estacionamiento', nextScene: 'chase_parking' }
    ]
  },
  office_search: {
    id: 'office_search',
    title: 'Oficina del Gerente',
    description: 'Tío Carlos encuentra una Ganzúa. Tía Elena encuentra una linterna. Juan escucha algo rascando el techo.',
    image: 'https://picsum.photos/seed/office/1200/800?blur=2',
    choices: [
      { text: 'Recoger Ganzúa y huir', nextScene: 'chase_parking', getItem: 'Ganzúa' }
    ]
  },
  locker_room: {
    id: 'locker_room',
    title: 'Dentro del Casillero',
    description: 'Juan y Tía Elena celebran en voz baja al ver las llaves. Pero el Teke Teke bloquea la salida. Tío Carlos te mira con determinación.',
    image: 'https://picsum.photos/seed/keys/1200/800?blur=1',
    choices: [
      { text: 'Agarrar llaves y correr', nextScene: 'chase_parking', getItem: 'Llaves del Chevrolet' },
      { text: 'Tío Carlos se queda para salvar a la familia', nextScene: 'ending_sacrifice', getItem: 'Llaves del Chevrolet' }
    ]
  },
  found_weapon: {
    id: 'found_weapon',
    title: 'Armería Improvisada',
    description: 'Le das el hacha al Tío Carlos, Tía Elena agarra un bate. Tú te quedas con la escopeta. Juan protege a Junior.',
    image: 'https://picsum.photos/seed/weapons/1200/800?blur=2',
    choices: [
      { text: 'Agarrar Escopeta', nextScene: 'chase_parking', getItem: 'Escopeta' },
      { text: 'Agarrar Hacha', nextScene: 'chase_parking', getItem: 'Hacha' }
    ]
  },
  chase_parking: {
    id: 'chase_parking',
    title: 'El Estacionamiento',
    description: 'Corren hacia el estacionamiento. Ves el Chevrolet, el viejo SEAT y a Marcos, el cajero, arrancando su potente camioneta negra.',
    image: 'https://picsum.photos/seed/parking_lot/1200/800?blur=1',
    choices: [
      { text: '¡Oficial Ramírez, ayúdenos!', nextScene: 'ending_security_help', requiredItem: 'Protección de Seguridad' },
      { text: '¡Marcos, espéranos! (Huir en Camioneta)', nextScene: 'ending_truck_escape' },
      { text: 'Lanzar Carne Fresca al monstruo', nextScene: 'ending_butcher', requiredItem: 'Carne Fresca' },
      { text: 'Correr al Chevrolet', nextScene: 'car_escape' },
      { text: 'Correr al SEAT Córdoba', nextScene: 'car_escape_seat', requiredItem: 'Llaves del SEAT' },
      { text: 'Usar distracción del cajero', nextScene: 'car_escape', requiredItem: 'Distracción Activa' },
      { text: 'Enfrentarla para protegerlos', nextScene: 'encounter' }
    ]
  },
  ending_security_help: {
    id: 'ending_security_help',
    title: 'FINAL SEGURIDAD: El Valor del Oficial Ramírez',
    description: 'El oficial Ramírez escucha tus gritos y corre hacia el estacionamiento. Saca su linterna cegadora y usa su radio para pedir refuerzos. El Teke Teke, confundido por las luces y el ruido de las sirenas que se acercan, huye hacia la oscuridad. Ramírez escolta a tu familia hasta un lugar seguro. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/police_lights/1200/800',
    choices: [
      { text: 'Jugar de nuevo', nextScene: 'start' }
    ]
  },
  ending_truck_escape: {
    id: 'ending_truck_escape',
    title: 'FINAL CAMIONETA: Escape con Marcos',
    description: 'Marcos frena en seco y les abre la caja de su camioneta. "¡Suban rápido!", grita. El motor ruge y salen disparados del estacionamiento justo cuando el Teke Teke saltaba hacia ellos. Marcos les da agua y los lleva a la estación de policía más cercana. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/truck_escape/1200/800',
    choices: [
      { text: 'Jugar de nuevo', nextScene: 'start' }
    ]
  },
  car_escape_seat: {
    id: 'car_escape_seat',
    title: 'El SEAT Córdoba 2002',
    description: 'Suben todos al SEAT. Tío Carlos mete la llave. El Teke Teke golpea el cristal con una fuerza brutal.',
    image: 'https://picsum.photos/seed/old_car/1200/800',
    choices: [
      { text: '¡Intentar arrancar!', nextScene: 'ending_good' }
    ]
  },
  car_failed_seat: {
    id: 'car_failed_seat',
    title: '¡EL COCHE NO ARRANCA!',
    description: 'El motor del SEAT tose y muere. El Teke Teke está rompiendo el parabrisas. ¡Tienen que salir YA! Si no tienen energía suficiente (Café), no llegarán a casa corriendo.',
    image: 'https://picsum.photos/seed/broken_car/1200/800?grayscale',
    choices: [
      { text: 'Tomar Café y correr a casa', nextScene: 'ending_home', requiredItem: 'Café' },
      { text: 'Correr a casa sin energía', nextScene: 'ending_exhausted' },
      { text: 'Quedarse e intentar arrancar de nuevo', nextScene: 'ending_bad_seat' }
    ]
  },
  ending_exhausted: {
    id: 'ending_exhausted',
    title: 'FINAL TRÁGICO: Agotamiento en el Camino',
    description: 'Intentan correr, pero el cansancio los vence a mitad de camino. Sin el impulso del café, tus piernas fallan y el Teke Teke los alcanza en la oscuridad de la carretera. Junior y tus tíos no pudieron seguir el ritmo. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/exhausted/1200/800?grayscale',
    isJumpscare: true,
    choices: [
      { text: 'Intentar de nuevo', nextScene: 'start' }
    ]
  },
  car_escape: {
    id: 'car_escape',
    title: 'El Chevrolet',
    description: 'Tío Carlos grita: "¡Abran las puertas!". Tía Elena mete a Junior rápido. Juan mira aterrorizado.',
    image: 'https://picsum.photos/seed/chevrolet/1200/800',
    choices: [
      { text: 'Usar Llaves', nextScene: 'ending_good', requiredItem: 'Llaves del Chevrolet' },
      { text: 'Usar Ganzúa', nextScene: 'ending_good', requiredItem: 'Ganzúa' },
      { text: '¡No puedo abrirla!', nextScene: 'ending_bad' }
    ]
  },
  encounter: {
    id: 'encounter',
    title: 'Cara a Cara',
    description: 'La criatura salta. Tío Carlos y Tía Elena intentan golpearla. ¡Es ahora o nunca!',
    image: 'https://picsum.photos/seed/horror_face/1200/800?grayscale&blur=3',
    isJumpscare: true,
    choices: [
      { text: 'Disparar Escopeta', nextScene: 'ending_action', requiredItem: 'Escopeta' },
      { text: 'Atacar con Hacha', nextScene: 'ending_action', requiredItem: 'Hacha' },
      { text: 'Apuñalar con Cuchillo', nextScene: 'ending_action', requiredItem: 'Cuchillo de Cocina' },
      { text: 'Morir protegiéndolos', nextScene: 'ending_bad' }
    ]
  },
  ending_good: {
    id: 'ending_good',
    title: 'FINAL BUENO: Familia a Salvo',
    description: 'Aceleras a fondo. Juan, Tía Elena, Junior y Tío Carlos están vivos. El coche ruge alejándose de la pesadilla. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/highway/1200/800',
    choices: [
      { text: 'Jugar de nuevo', nextScene: 'start' }
    ]
  },
  ending_bad: {
    id: 'ending_bad',
    title: 'FINAL MALO: Tragedia Total',
    description: 'El Teke Teke los alcanza a todos. Nadie sobrevive para contar lo que pasó en esa tienda. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/blood/1200/800?grayscale',
    isJumpscare: true,
    choices: [
      { text: 'Intentar de nuevo', nextScene: 'start' }
    ]
  },
  ending_bad_seat: {
    id: 'ending_bad_seat',
    title: 'FINAL TRÁGICO: El Coche no Arrancó',
    description: 'El motor del SEAT se apaga para siempre. El Teke Teke atraviesa el parabrisas. No hubo escape para la familia. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/broken_car/1200/800?grayscale',
    isJumpscare: true,
    choices: [
      { text: 'Intentar de nuevo', nextScene: 'start' }
    ]
  },
  ending_action: {
    id: 'ending_action',
    title: 'FINAL SECRETO: Héroes de la Noche',
    description: 'Toda la familia colabora para abatir a la criatura. Juan llama a la policía. La pesadilla terminó. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/victory/1200/800?blur=1',
    choices: [
      { text: 'Jugar de nuevo', nextScene: 'start' }
    ]
  },
  ending_sacrifice: {
    id: 'ending_sacrifice',
    title: 'FINAL TRÁGICO: El Sacrificio del Tío',
    description: 'Tío Carlos se queda atrás. Escuchas su último grito mientras Tía Elena llora en el coche. Llegas a casa con Juan, Tía Elena y Junior, pero Tío Carlos no volverá. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/sacrifice/1200/800?grayscale',
    choices: [
      { text: 'Jugar de nuevo', nextScene: 'start' }
    ]
  },
  ending_stealth: {
    id: 'ending_stealth',
    title: 'FINAL SIGILOSO: Sombras en el Techo',
    description: 'Toda la familia se esconde en los conductos. El Teke Teke pasa por debajo. Logran bajar y huir en silencio absoluto. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/ceiling/1200/800?blur=3',
    choices: [
      { text: 'Jugar de nuevo', nextScene: 'start' }
    ]
  },
  ending_home: {
    id: 'ending_home',
    title: 'Refugio Desesperado',
    description: 'Salen del SEAT y corren como nunca. Llegan a casa y se encierran, escondiéndose en el sótano. Escuchan rasguños en la puerta principal... pero están juntos con Tío Carlos, Tía Elena y Junior. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/home/1200/800?blur=2',
    choices: [
      { text: 'Investigar los ruidos', nextScene: 'house_attack' }
    ]
  },
  house_attack: {
    id: 'house_attack',
    title: '¡ATAQUE EN LA CASA!',
    description: 'Las garras del Teke Teke atraviesan la madera de la puerta. Tío Carlos grita: "¡No estamos seguros aquí! ¡Al Chevrolet, ahora!". La familia corre desesperada hacia el coche en la cochera.',
    image: 'https://picsum.photos/seed/house_horror/1200/800?grayscale&blur=2',
    isJumpscare: true,
    choices: [
      { text: 'Huir de vuelta al Chedraui', nextScene: 'return_to_chedraui' }
    ]
  },
  return_to_chedraui: {
    id: 'return_to_chedraui',
    title: 'Regreso al Chedraui',
    description: 'Manejas a toda velocidad de vuelta al supermercado. Es el único lugar con luces y gente. Ves al Oficial Ramírez y a Marcos en la entrada.',
    image: 'https://picsum.photos/seed/return_chedraui/1200/800?blur=1',
    choices: [
      { text: '¡AYUDA! 🆘 (Final Ayuda)', nextScene: 'ending_security_help' },
      { text: 'Atropellar a la criatura', nextScene: 'ending_action', requiredItem: 'Escopeta' }
    ]
  },
  ending_butcher: {
    id: 'ending_butcher',
    title: 'FINAL CARNICERO: El Banquete',
    description: 'Lanzas la carne fresca con todas tus fuerzas. El Teke Teke se detiene en seco, sus garras se clavan en la carne y comienza a devorarla con una ferocidad animal. Aprovechan el momento para subir al Chevrolet y escapar. La criatura estaba demasiado ocupada comiendo como para perseguirlos. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/meat_feast/1200/800?blur=2',
    choices: [
      { text: 'Jugar de nuevo', nextScene: 'start' }
    ]
  },
  ending_no_risk: {
    id: 'ending_no_risk',
    title: 'FINAL PACÍFICO: Sin Riesgos',
    description: 'Deciden que no vale la pena el riesgo. Dan media vuelta y salen del Chedraui antes de que algo malo pase. Cenarán cereal en casa, pero al menos están todos juntos y seguros. A veces, la mejor aventura es la que no se vive. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/safe_exit/1200/800?blur=1',
    choices: [
      { text: 'Jugar de nuevo', nextScene: 'start' }
    ]
  },
  ending_betrayal: {
    id: 'ending_betrayal',
    title: 'FINAL TRAIDOR: Traición a la Familia',
    description: 'Al no tener el objeto necesario, el pánico te domina. En lugar de buscar una solución, empujas a Junior y a tus tíos hacia la criatura para ganar tiempo y escapas solo por la puerta trasera. Vives el resto de tus días con la culpa de haber traicionado a tu propia sangre por un momento de cobardía. \n\nCreado por: Loro',
    image: 'https://picsum.photos/seed/betrayal/1200/800?grayscale',
    isJumpscare: true,
    choices: [
      { text: 'Cargar con la culpa (Reiniciar)', nextScene: 'start' }
    ]
  }
};
