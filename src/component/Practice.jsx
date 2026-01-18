import React from 'react'

function Practice({days, activity, time}) {
  function handleClick (){
  console.log('delete', days)
}
  return (
    <div className='prop_practice'>
        <h2>{days}</h2>
        <h4>{activity}</h4>
        <p>{time}</p>
        <button onClick={handleClick}>Delete</button> 
         {/* onClick event being called on this button but the action to be taken had beenn written in a seperate function above which is a good practice */}
    </div>
  )
}

export default Practice