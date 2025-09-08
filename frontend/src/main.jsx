import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

class ErrorCatcher extends React.Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false }
    }
    static getDerivedStateFromError() {
        return { hasError: true }
    }
    componentDidCatch(err, info) {
        // eslint-disable-next-line no-console
        console.error('Rendering error:', err, info)
    }
    render() {
        if (this.state.hasError) return <div style={{padding:20}}>An error occurred. Check the console.</div>
        return this.props.children
    }
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ErrorCatcher>
            <App />
        </ErrorCatcher>
    </StrictMode>
)
