"""
Sarcasm Detection Inference Script
Use this script to load the model and make predictions
"""

import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

class SarcasmDetector:
    """Production-ready sarcasm detection class"""

    def __init__(self, model_path="./model", device=None):
        """
        Initialize the sarcasm detector

        Args:
            model_path (str): Path to the model directory
            device (str): Device to run on ('cuda' or 'cpu')
        """
        self.device = device or ("cuda" if torch.cuda.is_available() else "cpu")

        print(f"Loading model from {model_path}...")
        self.tokenizer = AutoTokenizer.from_pretrained(model_path)
        self.model = AutoModelForSequenceClassification.from_pretrained(model_path)
        self.model.to(self.device)
        self.model.eval()
        print(f"Model loaded on {self.device}")

    def predict(self, text, return_probabilities=False):
        """
        Predict if text is sarcastic

        Args:
            text (str): Input text
            return_probabilities (bool): Return full probability distribution

        Returns:
            dict: Prediction results
        """
        # Tokenize
        inputs = self.tokenizer(
            text,
            return_tensors="pt",
            truncation=True,
            max_length=128,
            padding=True
        )
        inputs = {k: v.to(self.device) for k, v in inputs.items()}

        # Inference
        with torch.no_grad():
            outputs = self.model(**inputs)
            logits = outputs.logits
            probs = torch.softmax(logits, dim=-1)

        # Get prediction
        prediction = torch.argmax(probs, dim=-1).item()
        confidence = probs[0][prediction].item()

        result = {
            "text": text,
            "is_sarcastic": bool(prediction),
            "label": "Sarcastic" if prediction else "Non-Sarcastic",
            "confidence": float(confidence),
            "confidence_percent": f"{confidence*100:.2f}%"
        }

        if return_probabilities:
            result["probabilities"] = {
                "non_sarcastic": float(probs[0][0]),
                "sarcastic": float(probs[0][1])
            }

        return result

    def batch_predict(self, texts, batch_size=32):
        """
        Predict on multiple texts

        Args:
            texts (list): List of input texts
            batch_size (int): Batch size for processing

        Returns:
            list: List of prediction results
        """
        results = []
        for i in range(0, len(texts), batch_size):
            batch = texts[i:i+batch_size]
            for text in batch:
                results.append(self.predict(text))
        return results

    def explain(self, text):
        """
        Provide explanation for prediction

        Args:
            text (str): Input text

        Returns:
            dict: Prediction with explanation
        """
        result = self.predict(text, return_probabilities=True)

        # Add interpretation
        if result["is_sarcastic"]:
            result["interpretation"] = (
                "This text is sarcastic. The speaker's true sentiment is likely "
                "opposite to what is literally stated. The actual meaning should "
                "be interpreted in reverse of the positive/negative tone expressed."
            )
        else:
            result["interpretation"] = (
                "This text appears to be literal and non-sarcastic. "
                "The statement should be taken at face value."
            )

        return result


# Example usage
if __name__ == "__main__":
    # Initialize detector
    detector = SarcasmDetector()

    # Test examples
    test_texts = [
        "Oh great, another Monday morning!",
        "I love spending hours in traffic",
        "The weather is beautiful today",
        "Wow, what amazing customer service",
        "This is genuinely helpful, thank you!"
    ]

    print("\n" + "="*70)
    print("TESTING SARCASM DETECTION")
    print("="*70)

    for text in test_texts:
        result = detector.explain(text)
        print(f"\nInput: {result['text']}")
        print(f"  → {result['label']} ({result['confidence_percent']})")
        print(f"  → {result['interpretation']}")
