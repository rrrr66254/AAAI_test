import arxiv
import re

def get_paper_info(query, max_results=5):
    try:
        client = arxiv.Client()
        search = arxiv.Search(
            query=query,
            max_results=max_results,
            sort_by=arxiv.SortCriterion.Relevance
        )
        for r in client.results(search):
            print(f"[{r.published.date()}] {r.title}")
            print(f"Authors: {', '.join([a.name for a in r.authors])}")
            print(f"Summary: {r.summary[:300]}...")
            print(f"URL: {r.entry_id}\n")
    except Exception as e:
        print(f"Error for query {query}: {e}")

print("=== SOTA Papers SLT ===")
get_paper_info('("sign language translation" AND (2024 OR 2025 OR 2026))', 5)
print("=== Gloss-free SLT ===")
get_paper_info('("gloss-free" OR "gloss free" AND "sign language translation")', 5)
print("=== SOTA Papers SLR ===")
get_paper_info('("sign language recognition" AND continuous AND (2024 OR 2025 OR 2026))', 5)
print("=== Multimodal Audio + Sign ===")
get_paper_info('("sign language" AND ("audio" OR "speech" OR "multimodal"))', 10)
