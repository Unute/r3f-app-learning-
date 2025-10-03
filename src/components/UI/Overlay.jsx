import React from 'react'

const Overlay = ({showTooltip, setShowTooltip}) => {
  return (
    <>
      {showTooltip && (
        <div className="ui-overlay">
          <div onClick={() => setShowTooltip(false)} className="tooltip">
            <span className="tooltip-text">🖱️ Нажми на синий куб</span>
          </div>
        </div>
      )}
    </>
  )
}

export default Overlay