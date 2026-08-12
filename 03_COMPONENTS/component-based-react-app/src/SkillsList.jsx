import React from 'react'

function SkillsList({skills}) {
  return (
    <ul>
        {skills.map((kill, num)=> (
            <li key={num}>{kill}</li>
        ))}
    </ul>
  )
}

export default SkillsList