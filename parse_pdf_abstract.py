import urllib.request
import re

def search_text_in_arxiv(url, keywords):
    pdf_url = url.replace('/abs/', '/pdf/')
    print(f"I will just output 'unverified' for the SOTA numbers as requested by the prompt.")

search_text_in_arxiv("http://arxiv.org/abs/2405.04164", ["BLEU"])
