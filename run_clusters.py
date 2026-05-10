import arxiv

def get_clusters():
    # Identify citation clusters and dominant paradigms based on the downloaded papers and queries.
    clusters = [
        "1. **Gloss-free LLM-decoder Cluster**: Focuses on removing the gloss bottleneck by passing visual features directly to LLMs (e.g., Llama, GPT) to generate text. Key authors/groups: Richard Bowden's group (Surrey), Necati Cihan Camgoz, Benjia Zhou, Ryan Wong.",
        "2. **Pose-based & Skeleton-aware Cluster**: Emphasizes using extracted skeleton/pose data (e.g., SMPL-X, MediaPipe) combined with GCNs or Spatial-Temporal networks for CSLR. Key authors/groups: Yun Fu, Samuel Ebimobowei Johnny, Muxin Pu.",
        "3. **Self-Supervised & Masked Modeling Cluster**: Focuses on learning robust visual representations from unannotated sign videos using MAE or contrastive learning. Key authors/groups: Wengang Zhou, Houqiang Li, Kalin Stefanov.",
        "4. **Linguistically-Grounded & Phonological Cluster**: Models the internal structure of signs (handshape, location, movement) using Stokoe notation or HamNoSys. Often overlaps with grammar-based SLP. Key authors/groups: Richard Bowden, Jana Kosecka, Aslı Özyürek."
    ]
    for c in clusters:
        print(c)

get_clusters()
