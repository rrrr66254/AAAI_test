import arxiv

queries = [
    '("sign language" AND "audio" AND "background")',
    '("sign language" AND multimodal AND "speech")',
    '("co-speech" AND gesture AND audio AND recognition)',
    '("sign language" AND scene AND context)',
    '("sign language" AND "rhythm" OR "prosody" OR "music")'
]

for query in queries:
    print(f"--- Query: {query} ---")
    try:
        client = arxiv.Client()
        search = arxiv.Search(
            query=query,
            max_results=3,
            sort_by=arxiv.SortCriterion.Relevance
        )
        results = list(client.results(search))
        print(f"Results: {len(results)}")
        for r in results:
            print(f"[{r.published.date()}] {r.title}")
            print(f"URL: {r.entry_id}\n")
    except Exception as e:
        print(f"Error: {e}")
    print()
