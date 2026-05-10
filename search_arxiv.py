import arxiv
import datetime

queries = [
    '("sign language translation" AND (2024 OR 2025 OR 2026))',
    '("sign language recognition" AND continuous AND (2024 OR 2025))',
    '("sign language production" AND diffusion)',
    '("sign language" AND ("self-supervised" OR "self supervised"))',
    '("sign language" AND ("vision language model" OR "VLM"))',
    '("sign language" AND ("large language model" OR "LLM"))',
    '("sign language" AND ("Stokoe" OR "phonological"))',
    '("sign language" AND ("audio" OR "multimodal audio"))',
    '("continuous sign language recognition" AND benchmark)',
    '("gloss-free" AND "sign translation")',
    '("sign language" AND pretraining)',
    '("co-speech" AND gesture AND sign)'
]

for query in queries:
    print(f"--- Query: {query} ---")
    try:
        client = arxiv.Client()
        search = arxiv.Search(
            query=query,
            max_results=50,
            sort_by=arxiv.SortCriterion.SubmittedDate
        )
        results = list(client.results(search))
        print(f"Results: {len(results)}")
        for i, r in enumerate(results[:5]):
            print(f"[{i+1}] {r.published.date()}: {r.title}")
            print(f"    Authors: {', '.join([a.name for a in r.authors[:3]])}")
            print(f"    URL: {r.entry_id}")
    except Exception as e:
        print(f"Error: {e}")
    print()
