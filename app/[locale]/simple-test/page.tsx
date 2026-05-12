export default async function TestPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  
  return (
    <div style={{ padding: '50px', fontFamily: 'sans-serif' }}>
      <h1>✅ Routing Works!</h1>
      <p>Current locale: <strong>{locale}</strong></p>
      <p>If you can see this, the i18n routing is working correctly.</p>
      <ul>
        <li><a href="/en/simple-test">English</a></li>
        <li><a href="/fr/simple-test">French</a></li>
        <li><a href="/nl/simple-test">Dutch</a></li>
      </ul>
    </div>
  )
}
