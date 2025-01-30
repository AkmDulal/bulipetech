import React from 'react'
import Footer from "./Footer"
import Header from "./Header"
function LayoutComponent({children})  {
  return (
    <div>
      <Header /> <div>
        {children}
        </div> <Footer />
    </div>
  )
}

export default LayoutComponent
