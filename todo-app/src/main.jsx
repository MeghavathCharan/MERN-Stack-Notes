import './index.css'
import {createRoot} from 'react-dom/client'
import App from './App.jsx'

let rootContainer = document.getElementById('root')
createRoot(rootContainer).render(<App/>)
