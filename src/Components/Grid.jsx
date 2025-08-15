import React, { useEffect, useState } from 'react'
import Box from './Box.jsx'
import './Grid.css'

const BADGE_TEXT = "Seeking opportunities";

const Grid = () => {
  const [animatedText, setAnimatedText] = useState(BADGE_TEXT);
  const [show, setShow] = useState(true);

  useEffect(() => {
    let timeout1, timeout2;
    if (show) {
      setAnimatedText(BADGE_TEXT);
      timeout1 = setTimeout(() => setShow(false), BADGE_TEXT.length * 40 + 800);
    } else {
      setAnimatedText("");
      timeout2 = setTimeout(() => setShow(true), 400);
    }
    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, [show]);

  return (
    <div className='Main_body'>
        <div className="name">
            <p>
            Sai Kowluru
            </p>
            <div className="open-to-work-badge">
              <span className="dot"></span>
              <span className="badge-text">
                {animatedText.split("").map((char, i) => (
                  <span key={i} style={{ animationDelay: `${i * 0.04 + 0.2}s` }}>{char === " " ? '\u00A0' : char}</span>
                ))}
              </span>
            </div>
        </div>
        <div className="Boxes">
        <Box/>
        </div>
    </div>
  )
}

export default Grid
