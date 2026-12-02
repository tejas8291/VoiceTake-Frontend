import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/manrope/wght.css'
import './styles/global.css'
import { VoiceTakeApp } from './app/VoiceTakeApp'

createRoot(document.getElementById('root')!).render(<VoiceTakeApp />)
