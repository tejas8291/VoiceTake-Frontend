import type { Language } from '../../shared/types/voiceTake'

export const recordingLimits = {
  minimumSeconds: 30,
  maximumSeconds: 120,
  maximumBytes: 15 * 1024 * 1024,
}

export const recordingGuides: Record<Language, string> = {
  hi: 'नमस्ते, यह मेरी अपनी आवाज़ है। मैं साफ़ और आराम से बोल रहा हूँ। आज सुबह खिड़की से हल्की धूप आ रही थी। मैंने अपनी कहानी लिखी और सोचा, इसे सुनकर किसी को कैसा लगेगा? कभी कहानी धीरे आगे बढ़ती है, कभी एक छोटी सी बात हमें हैरान कर देती है। क्या आपने भी कभी ऐसा महसूस किया है? मुझे अपनी सामान्य आवाज़ में बात करना अच्छा लगता है। मैं थोड़ी देर रुकता हूँ, फिर अपनी बात पूरी करता हूँ। हर कहानी में एक नया एहसास होता है।',
  en: 'Hello, this is my own voice. I am speaking clearly, at a comfortable pace. This morning, a little sunlight came through the window. I sat down to write a story and wondered how someone might feel when they heard it. Sometimes a story unfolds slowly, and sometimes one small detail changes everything. Have you ever felt that way? I enjoy speaking in my everyday voice. I take a short breath, and then finish my thought. Every story has something new to share.',
  hinglish:
    'नमस्ते, this is my own voice. आज मैं अपनी normal speaking voice में एक छोटी story पढ़ रहा हूँ। सुबह मैंने अपना laptop खोला और एक नया idea लिखा। कहानी का main character एक शांत कमरे में बैठा था। Suddenly उसका phone बजा। उसे समझ नहीं आया, what should I do next? मैं आराम से बोलता हूँ, words को साफ़ रखता हूँ और sentence के बीच एक छोटी pause लेता हूँ। This recording will help me compare how my voice sounds in a new narration. हर नई कहानी कुछ अलग महसूस कराती है।',
}

export const previewTexts: Record<Language, string> = {
  hi: 'आरव धीरे-धीरे कमरे की तरफ बढ़ा। दरवाज़े के पीछे कौन था? यह मेरी नई कहानी की शुरुआत है।',
  en: 'Aarav slowly walked towards the room. Who was behind the door? This is the beginning of my new story.',
  hinglish:
    'आरव ने bedroom का door खोला। उसका phone फिर बजा। This time, कहानी में कुछ अलग था।',
}
