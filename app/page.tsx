import MapView from '@/components/MapView'

export default function Home() {
  return (
    <main className="relative w-full h-screen">
      <div className="absolute z-10 top-4 left-4 bg-black/70 px-4 py-2 rounded-lg">
        <h1 className="text-xl font-bold text-white">GapSense AI</h1>
        <p className="text-sm text-gray-300">Urban Demand Gaps</p>
      </div>

      <MapView />
    </main>
  )
}
