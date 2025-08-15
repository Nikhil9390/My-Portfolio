import React from 'react'
import './highlightbutton.css'
function HighlightButton() {
  return (
    <a href="#connect">
      <button className="button">
  <span className="actual-text text-4xl">Let's Connect</span>
  <span aria-hidden="true" className="hover-text text-4xl">Let's Connect</span>
</button>

    </a>
    

  )
}

export default HighlightButton
