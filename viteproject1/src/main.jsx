import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

function MyApp() {
  return (
    <>
    <App />
    <h1>BTech | Computer Engineering</h1>
    </>
  )
}

const anotherElement = (
  <a href="https://www.google.com" target="_blank" rel="noopener noreferrer">
    Click me to go to Google
  </a>
)

// const anotherUser = Prathamesh; 

const reactElement = React.createElement(
  'a',
  { href: 'https://linkedin.com/in/om-wanale', target: '_blank', style: { backgroundColor: 'blue', color: 'white', display: 'inline-block', textAlign: 'center', lineHeight: '100px', textDecoration: 'none' } },
  'Click me to go to LinkedIn',

)

createRoot(document.getElementById('root')).render(
  <>
    <MyApp />
    {anotherElement}
    <br />
    {reactElement}
  </>
)

export default MyApp;