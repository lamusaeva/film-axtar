function Yuklenir() {
  return (
    <div className="min-h-screen text-gray-900">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white/30 rounded-xl overflow-hidden animate-pulse">
              <div className="w-full h-64 bg-white/20" />
              <div className="p-3 flex flex-col gap-2">
                <div className="h-4 bg-white/20 rounded w-3/4" />
                <div className="h-3 bg-white/20 rounded w-1/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Yuklenir