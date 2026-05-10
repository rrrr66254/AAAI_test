import arxiv

queries = [
    '("sign language" AND "simultaneous interpreting" AND audio)',
    '("sign language" AND "song" AND rhythm)',
    '("sign language" AND representation AND multimodal AND pretraining AND audio)',
    '("sign language" AND translation AND "weak supervision" AND audio)',
    '("sign language" AND translation AND "cross-lingual" AND morphology)'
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
