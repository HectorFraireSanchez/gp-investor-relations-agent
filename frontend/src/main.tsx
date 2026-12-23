import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { wakeBackend } from './api/briefings'
import './styles.css'

void wakeBackend()
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
