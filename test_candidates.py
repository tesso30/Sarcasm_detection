from inference import SarcasmDetector
import sys

detector = SarcasmDetector(model_path="./model")

candidates = [
    "I'd agree with you but then we'd both be wrong.",
    "Great job breaking the production server.",
    "I love getting stuck in traffic for hours."
]

print("START_TEST")
for text in candidates:
    result = detector.predict(text)
    print(f"TEXT: {text}")
    print(f"LABEL: {result['label']}")
    print(f"CONF: {result['confidence_percent']}")
    print("---")
print("END_TEST")
