# Rona Rose — 23rd Monthsary Surprise

A romantic, mobile-friendly Flask website made for Rona Rose F. Magdaluyo from Kim Wendelle Arellano.

## Included
- Pink romantic theme
- Animated clickable envelope and greeting
- Photo gallery with 12 uploaded pictures
- Personal love letter
- Music player prepared for "A Thousand Years"

## 1. Install Python
Use Python 3.9 or newer.

## 2. Install dependencies
Open a terminal in this project folder and run:

```bash
python -m venv venv
```

Windows:
```bash
venv\Scripts\activate
```

macOS/Linux:
```bash
source venv/bin/activate
```

Then:
```bash
pip install -r requirements.txt
```

## 3. Add the song
The website includes a music player, but the MP3 audio itself is not included.
Place a legally obtained MP3 copy of **A Thousand Years** in:

`static/music/a-thousand-years.mp3`

The filename must match exactly. Browsers usually require a visitor interaction before audio can play, so the song attempts to start when the envelope is clicked. If it does not start, she can press the play button.

## 4. Run the website
```bash
python app.py
```
Open this address in your browser:

`http://127.0.0.1:5000`

## 5. Share it online
To let your girlfriend open it from her phone outside your Wi-Fi, deploy the folder to a Flask-compatible hosting service (for example, Render or PythonAnywhere). Follow that host's current deployment instructions. Do not use Flask's debug server as a public production server.

## Personalization
- Edit the photo captions in `app.py`.
- Edit the letter text in `templates/index.html`.
- Replace or add images in `static/images/`.
- Keep the audio filename above unchanged, or update the `<source>` in `templates/index.html`.
