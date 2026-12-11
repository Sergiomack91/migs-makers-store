# MIGSMakers

Escaparate web de MIGSMakers para presentar diseños y productos de fabricación digital. La web no procesa compras ni pagos: las consultas de precio, disponibilidad y personalización se realizarán por WhatsApp, email o Instagram.

> **Estado del proyecto:** prototipo visual con productos de ejemplo. Los enlaces de contacto se activan al configurar sus direcciones.

## Funcionalidades actuales

- Portada visual y páginas independientes para productos, quiénes somos, proceso, personalización y contacto.
- Fichas de producto con descripción, categoría y material.
- Acciones de consulta por producto mediante enlaces configurables a WhatsApp, email e Instagram.
- Formulario de contacto con campo trampa anti-bots, procesado por Formspree.
- Sin carrito, checkout ni gestión de pedidos en esta aplicación.
- Interfaz construida con Nuxt, Vue y Tailwind CSS.

## Requisitos

- Node.js y npm instalados.

## Instalación y desarrollo

Desde la carpeta del proyecto, instala las dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre la dirección que indique la terminal (por defecto, <http://localhost:3000>).

## Configurar los enlaces de contacto

Configura las variables de entorno públicas copiando `.env.example` como `.env`. El número de WhatsApp debe incluir el prefijo del país, sin `+`, espacios ni guiones:

```env
NUXT_PUBLIC_WHATSAPP_NUMBER=34600000000
NUXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/tu-cuenta/
NUXT_PUBLIC_TIKTOK_URL=https://www.tiktok.com/@tu-cuenta
NUXT_PUBLIC_VINTED_URL=https://www.vinted.es/member/tu-cuenta
NUXT_PUBLIC_WALLAPOP_URL=https://es.wallapop.com/app/user/tu-cuenta
NUXT_PUBLIC_ETSY_URL=https://www.etsy.com/shop/tu-tienda
NUXT_PUBLIC_EMAIL_ADDRESS=hola@tudominio.es
NUXT_PUBLIC_FORMSPREE_FORM_ID=tu_id_de_formulario
NUXT_PUBLIC_SITE_URL=https://tudominio.es
NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
NUXT_PUBLIC_GA_MEASUREMENT_ID=G-S1HTFCWCX6
```

Para el formulario, crea uno en Formspree, configura allí el email receptor y copia el identificador del formulario en `NUXT_PUBLIC_FORMSPREE_FORM_ID` (el valor que aparece después de `/f/` en su endpoint). Activa también las opciones de filtrado anti-spam disponibles en tu panel de Formspree; el formulario incluye un campo trampa adicional.

En Vercel, añade las variables en **Project Settings → Environment Variables** y selecciona los entornos correspondientes (Production, Preview y/o Development). Usa URLs completas para las redes sociales y el número de WhatsApp con prefijo internacional, solo dígitos. Las variables `NUXT_PUBLIC_*` se incluyen en el sitio y son visibles para los visitantes; no pongas secretos en ellas. Tras cambiar variables en Vercel, vuelve a desplegar el proyecto. En local, completa los valores en `.env` y reinicia el servidor. Si una variable está vacía, la acción correspondiente no se mostrará.

## Analítica

Activa **Web Analytics** en el panel del proyecto de Vercel (**Analytics → Enable**) para que `@vercel/analytics` empiece a registrar visitas tras el despliegue. Google Analytics 4 se integra directamente con el ID de medición `G-S1HTFCWCX6` que aparece en `nuxt.config.ts`; si necesitas cambiarlo por entorno, usa `NUXT_PUBLIC_GA_MEASUREMENT_ID`.

El banner no carga Google Analytics hasta que la persona visitante lo acepta; si lo rechaza o no responde, no se inicia. Las visitas y cambios de página se registran después del consentimiento. La elección se conserva 180 días y se puede cambiar en **Política de cookies → Configurar cookies analíticas**. Vercel Analytics funciona por separado y proporciona estadísticas agregadas sin cookies de terceros; revisa y completa la política de cookies y privacidad para los servicios y configuración reales antes de publicar. Tras activar Web Analytics en Vercel, vuelve a desplegar el proyecto.

Configura `NUXT_PUBLIC_SITE_URL` con la URL pública principal del sitio (por ejemplo, `https://tudominio.es`, sin barra final). Se usa para las URL canónicas y las etiquetas Open Graph/Twitter de las vistas previas al compartir. El favicon se sirve desde `public/favicon.ico`.

El sitemap se genera automáticamente en `/sitemap.xml` e incluye la portada, las páginas principales y las fichas de producto. Para que las URL sean absolutas y válidas, configura `NUXT_PUBLIC_SITE_URL` con el dominio de producción, vuelve a desplegar y comprueba `https://tudominio.es/sitemap.xml`.

Para registrar la web en Google Search Console:

1. Abre <https://search.google.com/search-console> e inicia sesión con la cuenta de Google que administrará el sitio.
2. Añade una propiedad de tipo **Prefijo de URL** con la dirección completa de producción, incluido `https://` y el dominio correcto.
3. Selecciona la verificación por **Etiqueta HTML**. Copia únicamente el valor del atributo `content` y configúralo como `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION` en Vercel.
4. Despliega de nuevo y pulsa **Verificar** en Search Console. La etiqueta de verificación debe permanecer en el sitio.
5. En la sección **Sitemaps**, envía `sitemap.xml`. Google rastreará las URL; su aparición en los resultados puede tardar y no está garantizada.

Como alternativa, puedes crear una propiedad de tipo **Dominio** y verificarla mediante un registro DNS TXT en el proveedor de tu dominio. Ese método cubre los subdominios y protocolos; sigue las instrucciones que muestra Search Console.

El formulario transmite datos personales a Formspree. Revisa sus condiciones y política de privacidad y completa la política de privacidad del sitio con la información real del tratamiento antes de publicarlo.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la compilación de producción. |
| `npm run preview` | Previsualiza localmente la compilación de producción. |
| `npm run generate` | Genera la versión estática del sitio. |

## Estructura principal

```text
app/
├── app.vue                     # Composición global, cabecera y pie
├── components/
│   ├── StorefrontSections.vue  # Contenido de las rutas del escaparate
│   ├── ProductContactActions.vue # Contacto contextual por producto
│   ├── SiteHeader.vue          # Cabecera y navegación
│   └── SiteFooter.vue          # Enlaces de contacto e información legal
├── composables/
│   └── useStorefrontContact.ts # Enlaces de WhatsApp e Instagram
├── data/
│   └── products.ts             # Productos de ejemplo
└── pages/
    ├── index.vue               # Portada
    ├── productos.vue           # Catálogo
    ├── quienes-somos.vue       # Información del equipo y materiales
    ├── proceso.vue             # Proceso de trabajo y preguntas frecuentes
    ├── personalizar.vue        # Opciones de personalización
    ├── contacto.vue            # Formulario de contacto
    └── producto/[slug].vue     # Ficha de producto
public/
└── images/
    └── products/               # Fotografías de los productos
nuxt.config.ts                  # Configuración de Nuxt y Tailwind CSS
```

## Personalización

Los productos de demostración se encuentran en `app/data/products.ts`. Actualiza ahí los nombres, descripciones y materiales. Para mostrar selectores en la ficha de un producto, añade sus opciones reales en `sizes` y `colors`; los selectores solo aparecen cuando hay opciones configuradas, y la selección se incluirá en los mensajes de WhatsApp y email. Las imágenes se guardan en `public/images/products/`; por ejemplo, reemplaza `soporte-auriculares.jpg` por tu fotografía conservando el mismo nombre para que la web la use automáticamente. Si cambias el nombre del archivo, actualiza también la ruta `image` del producto en `app/data/products.ts`. Las fotos actuales son ilustrativas y deben cambiarse por fotografías de los productos reales. El aviso legal y la política de cookies deben revisarse y completarse según la actividad, los servicios y la configuración real antes de publicar.

## Creador

**Sergio Rodríguez Quintana**
