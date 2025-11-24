from inference import SarcasmDetector
import sys

detector = SarcasmDetector(model_path="./model")

candidates = [
    "Yeah, right.",
    "Thanks a lot.",
    "Good job.",
    "This is just great.",
    "Oh, brilliant.",
    "Nice work, genius.",
    "I am so happy right now.",
    "What a surprise.",
    "Fascinating.",
    "Please continue.",
    "I'm shocked.",
    "Oh, really?",
    "You don't say.",
    "Tell me something I don't know.",
    "Wow, that is so interesting.",
    "I could listen to you all day.",
    "You are the best.",
    "I love waiting.",
    "Traffic is my favorite.",
    "Mondays are the best.",
    "I love exams.",
    "I enjoy pain.",
    "This is the best day ever.",
    "I am having the time of my life.",
    "Could you be any slower?",
    "Nice parking.",
    "Smooth move."
]

with open("results.txt", "w") as f:
    for text in candidates:
        result = detector.predict(text)
        f.write(f"TEXT: {text}\n")
        f.write(f"LABEL: {result['label']}\n")
        f.write(f"CONF: {result['confidence_percent']}\n")
        f.write("---\n")
print("Done writing results.")
