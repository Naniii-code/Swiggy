import { Button as MuiButton } from '@mui/material'
import React from 'react'

const Button = ({className,onClick,text}) => {
  return (

        <MuiButton variant='contained' className={className} onClick={onClick}>{text}</MuiButton>
  )
}

export default Button