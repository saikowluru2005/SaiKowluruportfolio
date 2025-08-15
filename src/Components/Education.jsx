
import React, { useState } from 'react'
import './Education.css'

const Education = () => {
  const [modalType, setModalType] = useState(null);

  const modalContent = {
    cvr: {
      title: 'CVR College of Engineering',
      lines: [
        '2022-2026',
        'Computer Science and Engineering',
        'CGPA : 8.55',
      ],
    },
    nalanda: {
      title: 'Nalandha Junior College',
      lines: [
        'Kothagudem',
        '2020-2022',
        'MPC',
        '95.1 %',
      ],
    },
    triveni: {
      title: 'Triveni School',
      lines: [
        'Kothagudem',
        '2020',
        'CGPA : 10.0',
      ],
    },
  };

  return (
    <div className='edu'>
      <p className='p1'>Education</p>
      <div className="button-50" onClick={() => setModalType('cvr')} style={{cursor:'pointer'}}>
        <p>CVR</p>
      </div>
      <div className="button-50" onClick={() => setModalType('nalanda')} style={{cursor:'pointer'}}>
        <p>Nalanda</p>
      </div>
      <div className="button-50" onClick={() => setModalType('triveni')} style={{cursor:'pointer'}}>
        <p>Triveni</p>
      </div>

      {modalType && (
        <div className="edu-modal-blur" onClick={() => setModalType(null)}>
          <div className="edu-modal-box" onClick={e => e.stopPropagation()}>
            <h2>{modalContent[modalType].title}</h2>
            {modalContent[modalType].lines.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
            <button className="edu-modal-close" onClick={() => setModalType(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Education
