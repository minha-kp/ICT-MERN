import { Button, TextField } from '@mui/material'
import React from 'react'
import { useState } from 'react'

const Statebasics = () => {
    var[name, setName] = useState('Minha')
    var[a, seta] = useState()
    const inputHandler = (e) => {
      console.log(e.target.value);
        setName(e.target.value)
    }
    //submit button function
    const submit=() => {
      seta(name)  
    }
  return (
    <div>
      <br /><br />
      <h1> welcome {a}</h1>
      <TextField variant='outlined' onChange={inputHandler}/><br /><br />
      <Button variant='contained' onClick={submit}>add</Button>
      </div>
  )
}

export default Statebasics
