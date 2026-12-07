export default function Home({ marker }) { return <main>{marker}</main> }
export async function getServerSideProps() {
  return { props: { marker: process.env.TOOLBAR_PRIVATE_MARKER || 'unset' } }
}
