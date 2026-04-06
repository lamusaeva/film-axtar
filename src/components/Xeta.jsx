function Xeta({ mesaj }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-white text-xl bg-red-500/30 px-6 py-4 rounded-xl">
        ⚠️ {mesaj || 'Xəta baş verdi'}
      </p>
    </div>
  )
}

export default Xeta