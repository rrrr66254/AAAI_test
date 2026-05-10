import arxiv
import urllib.request
from bs4 import BeautifulSoup
import re
import time

def extract_metrics(url):
    html_url = url.replace('/abs/', '/html/')
    try:
        req = urllib.request.Request(html_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
        soup = BeautifulSoup(html, 'html.parser')
        text = soup.get_text()

        # Look for BLEU-4 and WER mentions
        bleu = re.findall(r'BLEU-?4[:\s=]+([\d.]+)', text, re.IGNORECASE)
        wer = re.findall(r'WER[:\s=]+([\d.]+)', text, re.IGNORECASE)
        phoenix = re.findall(r'PHOENIX.*?([\d.]+)', text, re.IGNORECASE)

        return {"BLEU-4": bleu, "WER": wer, "PHOENIX": phoenix}
    except Exception as e:
        return {"error": str(e)}

# SOTA Papers
urls = [
    "http://arxiv.org/abs/2507.10306", # Contrastive Pretraining with Dual Visual Encoders for Gloss-Free Sign Language Translation
    "http://arxiv.org/abs/2405.04164", # Sign2GPT
    "http://arxiv.org/abs/2507.19840", # AutoSign
    "http://arxiv.org/abs/2401.05336"  # Towards Online Continuous Sign Language Recognition and Translation
]

for url in urls:
    print(f"Extracting from {url}...")
    metrics = extract_metrics(url)
    print(metrics)
    time.sleep(1)
