import React from 'react'
import { useState } from 'react'
import { Button, TextField } from '@mui/material'

const Name = () => {
    var[name, setname] = useState('')

    const input1=(e) => {
        setname('React')
    }


    const input2=(e) => {
        setname('JavaScript')
    }

        const input3=(e) => {
        setname('Html')
    }
    
  return (
    <div>
        <br />
        <h1> Welcome to {name}</h1>
        <Button variant='contained' color='success' onClick={input1}>React</Button>&nbsp;&nbsp;
        <Button variant='contained' color='error' onClick={input2}>JavaScript</Button>&nbsp;&nbsp;
        <Button variant='contained' color='warning' onClick={input3}>Html</Button>&nbsp;&nbsp;
      </div>
  )
}

export default Name
