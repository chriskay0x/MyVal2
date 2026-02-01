
function YesBtn({ handleYesClick }) {
  return (
    <button
        onClick={handleYesClick}
        className="px-10 py-4 text-xl font-['Poppins'] font-semibold text-white bg-linear-to-r from-rose-700 to-red-600 border-2 border-amber-400 rounded-full shadow-xl hover:scale-110 hover:shadow-rose-500/40 transition-all duration-300 transform"
    >
        YES! 😍
    </button>

  )
}

export default YesBtn