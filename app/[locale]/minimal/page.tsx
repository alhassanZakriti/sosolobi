export default async function MinimalPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  
  return (
    <div>
      <h1>Minimal Test Page</h1>
      <p>Locale: {locale}</p>
      <p>This is a minimal page without any imports or complex logic.</p>
    </div>
  )
}
