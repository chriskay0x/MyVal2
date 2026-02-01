
function NoBtn ({ moveButton, noBtnPosition, hasMoved }) {
  return (
    <button
              onMouseEnter={moveButton}
              onClick={moveButton}
              // We use dynamic template literals for the position class
              className={`w-40 px-4 py-3 text-lg font-['Poppins'] font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded-full hover:bg-rose-100 transition-all duration-200 ${hasMoved ? 'absolute' : ''}`}
              // Inline style is required for random coordinates
              style={hasMoved ? { top: noBtnPosition.top, left: noBtnPosition.left } : {}}
            >
              No 😢
            </button>
  )
}

export default NoBtn