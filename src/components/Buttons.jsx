import React from 'react';
import './Buttons.css';
export default function Buttons({value,onclick}=props){
return(
       <button className='btn' onClick={onclick}>{value}</button>
    )
}