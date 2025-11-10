import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// NEW: Import MUI ThemeProvider and your custome theme
import { ThemeProvider, CssBaseline } from '@mui/material'
import web3Theme from './Utils/theme'

const rootElement = document.getElementById('root')
if (!rootElement) {
    const errorDiv = document.createElement('div')
    errorDiv.innerHTML = `
        <h1>Missing Root Element</h1>
        <p>The root elemnent was not found. Please chech you index.html file.
    `
    document.body.appendChild(errorDiv)
    // TODO: Add a development safeguard if the root element is missing:
    // - Create a new div element with document.createElement('div')
    // - Set its innerHTML to include an <h1> with the text "Missing Root Element" and a <p> with the text "The root element was not found. Please check your index.html."
    // - Append the div to document.body
    // - Throw an error with the message "Root element not found"  to halt execution
    throw new Error('Root element not found')

}

const root = ReactDOM.createRoot(rootElement)
root.render(
    <React.StrictMode>
        <ThemeProvider theme={web3Theme}>
            <CssBaseline /> {/* Ensures consistent baseline styles for dark mode */}
            <App />
        </ThemeProvider>
    </React.StrictMode>
)