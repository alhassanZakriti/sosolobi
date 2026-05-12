export default async function TestPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  
  return (
    <div style={{ padding: '50px' }}>
      <h1>Test Page</h1>
      <p>Current locale: {locale}</p>
      <p>If you can see this, routing is working!</p>
    </div>
  )
}
