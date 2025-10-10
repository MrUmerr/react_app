import React from 'react'

const User = (props) => {
  return (
    <div>
     <h1>Name: {props.name}</h1>
      <h1>City: {props.city}</h1>
    </div>
  )
}

export default User
