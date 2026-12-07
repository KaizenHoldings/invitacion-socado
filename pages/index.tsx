import Head from 'next/head'
import type { GetServerSideProps } from 'next'
import { Afiche } from '../components/Afiche'
import { Ticket } from '../components/Ticket'
import { Beneficios } from '../components/Beneficios'
import { useFase } from '../components/useFase'
import { sinCache, estadoActual, vistaDeEnsayo } from '../lib/horario'
import { evento } from '../lib/evento'
import type { Estado, Vista } from '../lib/evento'

type Props = { inicial: Estado, vista: Vista, origen: string }
export const getServerSideProps: GetServerSideProps<Props> = async ({ query, res }) => {
  res.setHeader('Cache-Control', sinCache)
  const vista = vistaDeEnsayo(query.vista)
  let inicial: Estado
  try {
    inicial = await estadoActual(vista)
  } catch {
    console.error('No se pudo leer horaBeneficios. Comprueba la conexión y el formato HH:mm.')
    inicial = { beneficios: null, revisarEn: 3000 }
  }
  return { props: { inicial, vista, origen: process.env.SITE_ORIGIN?.replace(/\/$/, '') ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '') } }
}

export default function Invitacion({ inicial, vista, origen }: Props) {
  const { beneficios } = useFase(inicial, vista)
  const titulo = 'Socado · Apertura en La Castellana'
  const descripcion = 'Una nueva forma de vivir Socado está por llegar. 8 de diciembre de 2026 · Torre BNC, Caracas.'
  return <>
    <Head>
      <title>{titulo}</title>
      <meta name="description" content={descripcion}/>
      <meta name="theme-color" content="#0b3546"/>
      <meta property="og:type" content="website"/>
      <meta property="og:title" content={titulo}/>
      <meta property="og:description" content={descripcion}/>
      <meta property="og:image" content={origen + '/arte/invitacion.jpg'}/>
      <meta property="og:image:alt" content="Invitación de Socado a la apertura en la Torre BNC"/>
      {origen && <meta property="og:url" content={origen + '/'}/>}
      {vista && <meta name="robots" content="noindex,nofollow"/>}
      <link rel="preload" as="image" href="/arte/mapa.svg" fetchPriority="high" data-arte-entrada=""/>
      <link rel="preload" as="image" href="/arte/torre.webp" fetchPriority="high" data-arte-entrada=""/>
      <link rel="preload" as="image" href="/arte/logo.svg" data-arte-entrada=""/>
      <link rel="preload" as="image" href="/arte/mensaje.svg" data-arte-entrada=""/>
      <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fuentes/raleway.woff2"/>
    </Head>
    <main>
      <div className="escena"><div className="soporte"><div className="afiche">
        <h1 className="solo-lector">Socado · {evento.rotulo.join(' ')}</h1>
        <p className="solo-lector">Una nueva forma de vivir Socado está por llegar</p>
        <p className="solo-lector">8 de diciembre de 2026. Apertura en La Castellana, Caracas.</p>
        <Afiche/>
        <Ticket abierto={!!beneficios}/>
      </div></div></div>
      <div className="solo-lector" role="status">{beneficios ? 'Tus beneficios ya están disponibles.' : ''}</div>
      {beneficios && <Beneficios detalle={beneficios}/>}
    </main>
  </>
}
