from inference import SarcasmDetector

detector = SarcasmDetector(model_path="./model")

candidates = [
    "Oh, joy! Another Monday. Just what I always wanted.",
    "I love getting stuck in traffic for hours.",
    "Yeah, right.",
    "Thanks for nothing.",
    "Great job breaking the production server.",
    "Oh wow, I am so incredibly excited to do my taxes.",
    "This is the best day of my life, said no one ever.",
    "I'm not arguing, I'm just explaining why I'm right.",
    "Oh, I'm sorry. Was I talking while you were interrupting?",
    "Clearly, you are a genius.",
    "I love it when you ignore me.",
    "Fantastic work on that report, it was completely wrong.",
    "Oh great, another meeting that could have been an email.",
    "I absolutely adore waiting in line at the DMV.",
    "Please, tell me more about your fascinating diet.",
    "Nice perfume. Must be the 'Vengeance' scent.",
    "I'd agree with you but then we'd both be wrong."
]

print("Testing candidates...")
for text in candidates:
    result = detector.predict(text)
    print(f"Text: {text}")
    print(f"Prediction: {result['label']} ({result['confidence_percent']})")
    print("-" * 20)
