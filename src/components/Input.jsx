import { TextField } from '@mui/material'

const Input = ({type,placeholder,onChange,value}) => {
  return (
    <div>
      <TextField type={type} placeholder={placeholder} onChange={onChange} value={value}/>
    </div>
  )
}

export default Input