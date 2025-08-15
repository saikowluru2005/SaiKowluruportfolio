import React from 'react'
import './Box.css'

const Box = () => {
  return (
    <div className='links'>
      <a
        href="https://github.com/saikowluru2005"
        className="button-50"
        role="button"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <img width="50" height="50" src="https://img.icons8.com/material-sharp/50/github.png" alt="github"/>
      </a>
      <a
        href="https://www.linkedin.com/in/kowluru-sai"
        className="button-50"
        role="button"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <img width="50" height="50" src="https://img.icons8.com/ios-filled/50/linkedin.png" alt="linkedin"/>
      </a>
      <a
        href="mailto:saikowluru3@gmail.com"
        className="button-50"
        role="button"
        aria-label="Email"
      >
        <img width="50" height="50" src="https://img.icons8.com/material/50/mail.png" alt="mail"/>
      </a>
    </div>
  )
}

export default Box
