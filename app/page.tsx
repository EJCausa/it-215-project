export default function Home() {
  return (
    <main className="h-dvh w-full bg-black">
      <h1 className="sr-only">Tetris</h1>
      <iframe
        src="/tetris.html"
        title="Tetris game"
        className="block h-full w-full border-0"
      />
    </main>
  )
}
