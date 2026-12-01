from flask import Flask, render_template
from pathlib import Path

app = Flask(__name__)
ROOT = Path(__file__).resolve().parent

# Your uploaded memories are already included in static/images.
PHOTO_CAPTIONS = [
    "My favorite smile, my favorite person. ❤️",
    "A little moment that means so much to me.",
    "With you, ordinary days become special.",
    "One more memory I want to keep forever. ✨",
    "I am happiest when I am beside you.",
    "Every picture tells a little part of our story.",
    "More memories, more laughter, more us.",
    "My favorite place will always be by your side.",
    "Thank you for making life sweeter.",
    "A moment I will always treasure.",
    "Here's to all the beautiful days ahead.",
    "You and me — my favorite kind of forever. 💗",
]

def get_photos():
    image_dir = ROOT / "static" / "images"
    photos = sorted(image_dir.glob("*.jpg"))
    result = []
    for index, path in enumerate(photos):
        caption = PHOTO_CAPTIONS[index % len(PHOTO_CAPTIONS)]
        result.append({"file": path.name, "caption": caption})
    return result

@app.route("/")
def home():
    return render_template("index.html", photos=get_photos())

if __name__ == "__main__":
    # Run locally at http://127.0.0.1:5000
    app.run(debug=True)
