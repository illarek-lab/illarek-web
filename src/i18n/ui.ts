export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/**
 * Antepone el subdirectorio en el que vive el sitio.
 *
 * En illarek.org el sitio está en la raíz y esto no hace nada. En GitHub
 * Pages vive bajo /illarek-web/, y como Astro NO reescribe los enlaces que
 * uno escribe a mano (solo los assets), todo href tiene que pasar por aquí.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/**
 * Prefija una ruta con el idioma y con el subdirectorio del sitio.
 * El español no lleva prefijo de idioma. Siempre devuelve barra final: así
 * el navegador no tiene que pedir /en para que el servidor lo mande a /en/.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const conIdioma = lang === defaultLang ? clean : clean === '/' ? '/en/' : `/en${clean}`;
  return withBase(conIdioma);
}

export const ui = {
  es: {
    'meta.title': 'Illarek — Tecnología abierta para comunidades',
    'meta.description':
      'Illarek construye herramientas de código abierto para comunidades que operan sin conectividad, sin presupuesto y sin margen de error. Desde el Perú.',
    'nav.mission': 'Misión',
    'nav.projects': 'Proyectos',
    'nav.values': 'Principios',
    'nav.notes': 'Notas',
    'nav.contact': 'Contacto',
    'nav.skip': 'Saltar al contenido',
    'nav.menu': 'Menú',

    'hero.eyebrow': 'Organización de tecnología cívica · Lima, Perú',
    'hero.title.1': 'Tecnología que funciona',
    'hero.title.2': 'donde no llega',
    'hero.title.3': 'la señal.',
    'hero.lede':
      'Hacemos programas gratuitos para colegios, organizaciones y comunidades que trabajan sin internet, sin presupuesto y sin margen de error.',
    'hero.cta.projects': 'Ver qué hacemos',
    'hero.cta.contact': 'Hablar con nosotros',
    'hero.khipu.note':
      'Cada cordel es un proyecto activo. Los nudos cuentan sus componentes.',

    'mission.label': 'Misión',
    'mission.title': 'Escribimos código para lugares que el software suele ignorar.',
    'mission.p1':
      'Hacemos programas de computadora y aplicaciones de celular para resolver problemas concretos: un colegio que lleva las notas en cuadernos, una comunidad que se queda incomunicada cuando cae la señal. No cobramos por usarlos.',
    'mission.p2':
      'Trabajamos con tres reglas que no negociamos: los datos de las personas se protegen desde el primer día, todo tiene que funcionar sin internet y en celulares viejos, y quien va a usar la herramienta decide cómo se hace.',
    'mission.name.label': 'Sobre el nombre',
    'mission.name':
      'Illarek viene del quechua <em>illariy</em>: amanecer, empezar a dar luz. La organización continúa el trabajo iniciado como Kankunapaq.',

    'projects.label': 'Proyectos',
    'projects.title': 'En qué estamos trabajando.',
    'projects.who': 'Para quién es',
    'projects.components': 'Qué permite hacer',
    'projects.tech': 'Detalle técnico',

    'p1.name': 'Sistema para colegios',
    'p1.cord': 'Escuela',
    'p1.who': 'Colegios y escuelas rurales sin área de sistemas',
    'p1.summary':
      'Reemplaza los cuadernos y los archivos de Excel sueltos. Guarda matrículas, asistencia y notas en un solo lugar, y avisa cuándo un alumno está faltando tanto que probablemente va a dejar el colegio, mientras todavía se puede hacer algo.',
    'p1.f1': 'Matrícula, asistencia y notas en un solo lugar',
    'p1.f2': 'Aviso temprano cuando un alumno está en riesgo de abandonar',
    'p1.f3': 'Los datos de cada niño se guardan protegidos: ni nosotros podemos leerlos',
    'p1.f4': 'Reportes ya armados para presentar a la UGEL',

    'p2.name': 'App para comunicarse sin señal',
    'p2.cord': 'Malla',
    'p2.who': 'Comunidades aisladas, brigadas de emergencia y marchas pacíficas',
    'p2.summary':
      'Una aplicación de celular que conecta los teléfonos entre sí, directamente, sin pasar por internet ni por la antena de la operadora. Sirve cuando no hay señal, cuando se cayó por un desastre o cuando alguien la cortó a propósito.',
    'p2.f1': 'Los mensajes van de un celular a otro, sin internet',
    'p2.f2': 'Un mapa compartido donde marcar dónde está cada quien',
    'p2.f3': 'Solo quien recibe el mensaje puede leerlo',
    'p2.f4': 'No pide cuenta, ni correo, ni número de teléfono',

    'p3.name': 'Herramientas para otros equipos',
    'p3.cord': 'Taller',
    'p3.who': 'Otras organizaciones y equipos técnicos que quieran partir de lo hecho',
    'p3.summary':
      'Publicamos gratis las piezas sueltas de nuestro trabajo para que otra organización no tenga que empezar de cero. Es la parte más técnica de lo que hacemos, y está pensada para quien programa.',
    'p3.f1': 'Piezas de programa listas para reutilizar',
    'p3.f2': 'Métodos explicados para proteger datos sensibles',
    'p3.f3': 'Datos abiertos que cualquiera puede revisar',

    'values.label': 'Principios',
    'values.title': 'Cuatro reglas que no doblamos.',
    'v1.title': 'La privacidad va primero',
    'v1.body':
      'Protegemos los datos desde el primer día, no cuando ya hubo un problema. Y si un dato no es imprescindible, sencillamente no lo pedimos.',
    'v2.title': 'Debe funcionar sin red',
    'v2.body':
      'Damos por hecho que no habrá internet, ni batería, ni un teléfono reciente. Si falla en esas condiciones, no está terminado.',
    'v3.title': 'El código se libera',
    'v3.body':
      'Publicamos todo gratis y a la vista: cualquiera puede revisar cómo funciona, adaptarlo o seguirlo sin pedirnos permiso.',
    'v4.title': 'El impacto se mide',
    'v4.body':
      'Definimos qué cuenta como éxito antes de escribir la primera línea, y publicamos el resultado aunque sea negativo.',

    'notes.label': 'Notas',
    'notes.title': 'Notas de trabajo',
    'notes.lede':
      'Lo que aprendemos en campo y cómo tomamos nuestras decisiones. Son apuntes técnicos, escritos sobre todo para quien programa.',
    'notes.all': 'Ver todas las notas',
    'notes.back': 'Volver a las notas',
    'notes.empty': 'Todavía no hay notas publicadas.',
    'notes.readingTime': 'min de lectura',

    'contact.label': 'Contacto',
    'contact.title': 'Escríbenos.',
    'contact.body': 'Respondemos todos los correos, aunque sea para decir que no podemos.',
    'contact.org.title': 'Tu organización necesita algo así',
    'contact.org.body':
      'Colegios, municipalidades, ONGs y colectivos. Cuéntanos qué problema tienes y vemos si alguna de nuestras herramientas sirve, o si conocemos a alguien que ya lo resolvió. No cobramos por conversar.',
    'contact.org.cta': 'Contar mi caso',
    'contact.dev.title': 'Quieres construir con nosotros',
    'contact.dev.body':
      'Programadores, investigadores y gente que quiera aportar de otras formas: traducir, documentar, probar en campo o dar una mano con el diseño. Todo el código está publicado.',
    'contact.dev.cta': 'Ver el código',
    'contact.email': 'Escríbenos',
    'contact.github': 'Ver el código',

    'footer.tagline': 'Tecnología abierta para comunidades.',
    'footer.rights': 'Contenido bajo licencia CC BY-SA 4.0. Código bajo licencias libres.',
    'footer.prev': 'Antes conocidos como Kankunapaq',
  },

  en: {
    'meta.title': 'Illarek — Open technology for communities',
    'meta.description':
      'Illarek builds open source tools for communities that operate without connectivity, without budget and without room for error. From Peru.',
    'nav.mission': 'Mission',
    'nav.projects': 'Projects',
    'nav.values': 'Principles',
    'nav.notes': 'Notes',
    'nav.contact': 'Contact',
    'nav.skip': 'Skip to content',
    'nav.menu': 'Menu',

    'hero.eyebrow': 'Civic technology organization · Lima, Peru',
    'hero.title.1': 'Technology that works',
    'hero.title.2': 'where the signal',
    'hero.title.3': 'runs out.',
    'hero.lede':
      'We make free software for schools, organizations and communities that work without internet, without budget and without room for error.',
    'hero.cta.projects': 'See what we make',
    'hero.cta.contact': 'Talk to us',
    'hero.khipu.note': 'Each cord is an active project. The knots count its components.',

    'mission.label': 'Mission',
    'mission.title': 'We write code for the places software tends to skip.',
    'mission.p1':
      'We build software and phone apps for concrete problems: a school keeping grades in paper notebooks, a village cut off the moment the signal drops. Nobody pays to use them.',
    'mission.p2':
      'Three rules are not up for negotiation: people\u2019s data is protected from day one, everything has to work offline and on old phones, and whoever will use the tool decides how it gets made.',
    'mission.name.label': 'On the name',
    'mission.name':
      'Illarek comes from the Quechua <em>illariy</em>: to dawn, to begin giving light. The organization continues the work started as Kankunapaq.',

    'projects.label': 'Projects',
    'projects.title': 'What we are working on.',
    'projects.who': 'Who it is for',
    'projects.components': 'What it lets you do',
    'projects.tech': 'Technical detail',

    'p1.name': 'System for schools',
    'p1.cord': 'School',
    'p1.who': 'Schools and rural classrooms with no IT staff',
    'p1.summary':
      'It replaces the paper notebooks and the scattered spreadsheets. Enrollment, attendance and grades live in one place, and it flags when a pupil is missing so much school that they are likely to drop out, while there is still time to act.',
    'p1.f1': 'Enrollment, attendance and grades in one place',
    'p1.f2': 'An early warning when a pupil is at risk of dropping out',
    'p1.f3': 'Each child\u2019s data is stored protected: not even we can read it',
    'p1.f4': 'Reports ready to hand to the education authority',

    'p2.name': 'App for talking without signal',
    'p2.cord': 'Mesh',
    'p2.who': 'Isolated communities, emergency crews and peaceful marches',
    'p2.summary':
      'A phone app that links handsets straight to each other, without going through the internet or the carrier\u2019s tower. It works where there is no signal, where a disaster took it down, or where somebody cut it on purpose.',
    'p2.f1': 'Messages travel from one phone to the next, with no internet',
    'p2.f2': 'A shared map for marking where everyone is',
    'p2.f3': 'Only the person receiving a message can read it',
    'p2.f4': 'No account, no email, no phone number',

    'p3.name': 'Tools for other teams',
    'p3.cord': 'Workshop',
    'p3.who': 'Other organizations and technical teams who would rather not start over',
    'p3.summary':
      'We publish the loose pieces of our work for free so another organization does not have to start from scratch. This is the most technical part of what we do, and it is aimed at people who write code.',
    'p3.f1': 'Ready-made pieces of software to reuse',
    'p3.f2': 'Documented methods for handling sensitive data',
    'p3.f3': 'Open data anyone can check',

    'values.label': 'Principles',
    'values.title': 'Four rules we do not bend.',
    'v1.title': 'Privacy comes first',
    'v1.body':
      'We protect data from day one, not after something goes wrong. And if a piece of data is not essential, we simply do not ask for it.',
    'v2.title': 'It has to work offline',
    'v2.body':
      'We assume there will be no internet, no battery and no recent phone. If it breaks under those conditions, it is not finished.',
    'v3.title': 'The code gets released',
    'v3.body':
      'We publish everything free and in the open: anyone can check how it works, adapt it or carry it forward without asking us.',
    'v4.title': 'Impact gets measured',
    'v4.body':
      'We define what counts as success before writing the first line, and we publish the result even when it is negative.',

    'notes.label': 'Notes',
    'notes.title': 'Working notes',
    'notes.lede':
      'What we learn in the field and how we make our decisions. These are technical notes, written mostly for people who code.',
    'notes.all': 'Read all notes',
    'notes.back': 'Back to notes',
    'notes.empty': 'No notes published yet.',
    'notes.readingTime': 'min read',

    'contact.label': 'Contact',
    'contact.title': 'Write to us.',
    'contact.body': 'We answer every email, even if only to say we cannot help.',
    'contact.org.title': 'Your organization needs something like this',
    'contact.org.body':
      'Schools, local government, NGOs and grassroots groups. Tell us what problem you have and we will see whether one of our tools fits, or whether we know someone who already solved it. Talking costs nothing.',
    'contact.org.cta': 'Tell us your case',
    'contact.dev.title': 'You want to build with us',
    'contact.dev.body':
      'Developers, researchers, and people who want to help in other ways: translating, documenting, testing in the field or lending a hand with design. All the code is public.',
    'contact.dev.cta': 'Read the code',
    'contact.email': 'Email us',
    'contact.github': 'Read the code',

    'footer.tagline': 'Open technology for communities.',
    'footer.rights': 'Content under CC BY-SA 4.0. Code under free licenses.',
    'footer.prev': 'Previously known as Kankunapaq',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key];
  };
}
