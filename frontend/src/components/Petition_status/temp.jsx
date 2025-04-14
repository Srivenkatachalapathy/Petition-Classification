import React from 'react';

const steps = [
  { title: 'Petition Uploaded', time: '', status: 'done' },
  { title: 'Petition Received by Officer', time: '', status: 'done' },
  { title: 'Under Scrutiny', time: '', status: 'active' },
  { title: 'Approved', time: '', status: 'pending' },
  { title: 'Rejected', time: '', status: 'pending' },
];

const StatusTimeline = () => {
  return (
    <div style={{ maxWidth: '500px', margin: '30px auto', padding: '20px' }}>
      {steps.map((step, index) => (
        <div key={index} style={{ display: 'flex', alignItems: 'flex-start', position: 'relative' }}>
          {/* Dot */}
          <div style={{
            height: 15,
            width: 15,
            borderRadius: '50%',
            backgroundColor:
              step.status === 'done' ? 'green' :
              step.status === 'active' ? 'dodgerblue' :
              'gray',
            marginRight: 20,
            marginTop: 5,
            position: 'relative',
            zIndex: 1
          }}></div>

          {/* Line */}
          {index < steps.length - 1 && (
            <div style={{
              position: 'absolute',
              top: 25,
              left: 7,
              height: '100%',
              width: 2,
              backgroundColor: '#ccc',
              zIndex: 0
            }}></div>
          )}

          {/* Content */}
          <div>
            <div style={{ fontWeight: 'bold' }}>{step.title}</div>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>{step.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatusTimeline;
