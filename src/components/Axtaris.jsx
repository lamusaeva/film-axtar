function Axtaris({ axtar, setAxtar, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="flex gap-2 mb-10 max-w-xl mx-auto">
      <input
        value={axtar}
        onChange={e => setAxtar(e.target.value)}
        placeholder="Film adı yazın..."
        className="flex-1 px-4 py-3 rounded-lg border border-white/30 focus:outline-none focus:border-white bg-white/20 text-white placeholder-white/50 shadow-sm"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-pink-500 text-white font-bold rounded-lg hover:bg-pink-400 transition shadow-sm"
      >
        Axtar
      </button>
    </form>
  )
}

export default Axtaris