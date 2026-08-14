/**
 * Datos de la organización. Único lugar donde tocar correo, repositorio
 * y redes: todo lo demás los lee de aquí.
 */
export const SITE = {
  name: 'Illarek',
  domain: 'illarek.org',
  email: 'hola@illarek.org',
  // Apunta a la organización, no al repositorio del sitio: quien pulsa
  // "Ver el código" quiere ver los proyectos, no esta página.
  github: 'https://github.com/illarek-lab',
  repo: 'https://github.com/illarek-lab/illarek-web',
  // Dominio anterior, mantenido con redirección 301 permanente
  previousDomain: 'kankunapaq.com',
} as const;
