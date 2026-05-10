import arxiv
import re

def search_paper_refs(query):
    print(f"Searching: {query}")
    try:
        client = arxiv.Client()
        search = arxiv.Search(
            query=query,
            max_results=3,
            sort_by=arxiv.SortCriterion.Relevance
        )
        for r in client.results(search):
            print(f"[{r.published.date()}] {r.title}")
            print(f"URL: {r.entry_id}\n")
    except Exception as e:
        print(f"Error: {e}")

search_paper_refs('("sign language" AND ("benchmark" OR "dataset" OR "SOTA"))')
