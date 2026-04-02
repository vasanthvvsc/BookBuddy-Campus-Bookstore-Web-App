import React from 'react';
 const footerStyle: React.CSSProperties = {
  background: 'linear-gradient(90deg, #4756d8 0%, #6f8dfc 100%)',
  borderTop: '1px solid rgba(0,0,0,0.06)',
  padding: '1rem',
  textAlign: 'center',
  color: '#fff'
};
  const Footer: React.FC = () => { 
    return ( 
    <footer style={footerStyle}> 
    <p>© 2026 BookBuddy. All rights reserved. Built for campus students.</p> 
    </footer> 
    ); 
  };
  export default Footer;