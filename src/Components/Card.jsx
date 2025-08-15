import React from 'react'
import './Card.css'
const Card = () => {
  return (
    <>
      <a
        className='Card project-card'
        href='https://github.com/saikowluru2005/Youtube-popup-extension'
        target='_blank'
        rel='noopener noreferrer'
        style={{ textDecoration: 'none' }}
      >
        <div className="content">
          <p>YouTube Popup Extension</p>
        </div>
        <div className="desc">
          <p>YouTube Popup Extension is a browser extension that allows you to watch YouTube videos in a popup window.</p>
        </div>
        <div className="tech">
          <div className="t1">
            <p>ReactJS</p>
          </div>
          <div className="t1">
            <p>Python</p>
          </div>
        </div>
      </a>
      <a
        className='Card project-card'
        href='https://github.com/saikowluru2005/NutriGen'
        target='_blank'
        rel='noopener noreferrer'
        style={{ textDecoration: 'none' }}
      >
        <div className="content">
          <p>NutriGEN - AI Fitness Trainer</p>
        </div>
        <div className="desc">
          <p>Integrated Gemini Flash API for macro/micronutrient insights and diet-based suggestions.</p>
        </div>
        <div className="tech">
          <div className="t1">
            <p>ReactJS</p>
          </div>
          <div className="t1">
            <p>Python</p>
          </div>
          <div className="t1">
            <p>GenAI</p>
          </div>
        </div>
      </a>
    </>
  )
}

export default Card
