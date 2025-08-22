import React from 'react'
import Form from './Component/Form'
import ContainerItems from './Component/ContainerItems'

const App = () => {
  return (
    <div className='grid md:grid-cols-2'>
     <Form/>
     <ContainerItems/>
    </div>
  )
}

export default App
