import os
from dotenv import load_dotenv
from fastapi import FastAPI
from groq import Groq
from sentence_transformers import SentenceTransformer
from pymongo import MongoClient

load_dotenv()

# ── Clients ────────────────────────────────────────────
groq_client = Groq()
app = FastAPI()
embed_model = SentenceTransformer("all-MiniLM-L6-v2")

mongo_client = MongoClient(os.environ["MONGODB_URI"])
db = mongo_client["ecommerce"]
products_col = db["products"]


def load_products():
    """Fetch all products from MongoDB. Called on every request so new
    products are included in real time without restarting the server."""
    docs = list(products_col.find({}, {"_id": 1, "name": 1, "priceCents": 1, "keywords": 1, "image": 1}))
    return docs


def build_vectors(products):
    texts = [p["name"] + ". " + ", ".join(p.get("keywords", [])) for p in products]
    return embed_model.encode(texts, normalize_embeddings=True)


# ── Routes ─────────────────────────────────────────────

@app.get("/search")
def search(question: str, max_price: int = 100000):
    products = load_products()
    vectors = build_vectors(products)
    q_vec = embed_model.encode(question, normalize_embeddings=True)
    scores = vectors @ q_vec

    results = []
    for p, score in zip(products, scores):
        price = p["priceCents"] / 100
        if price <= max_price:
            results.append({
                "id":    str(p["_id"]),
                "name":  p["name"],
                "price": price,
                "image": p.get("image", ""),
                "score": float(score)
            })

    results.sort(key=lambda r: r["score"], reverse=True)
    return results[:3]


@app.get("/chat")
def chat(question: str, max_price: int = 100000):
    found = search(question, max_price)

    if not found:
        return {"answer": "Sorry, I couldn't find any matching products right now.", "products": []}

    items = "\n".join(f"- {p['name']}, ₹{p['price']:.0f}" for p in found)
    prompt = f"""You are a helpful shop assistant for IndoBazar, an Indian e-commerce store.
Suggest only the products listed below that best match what the customer wants.
Reply in 2 short sentences of plain text, no markdown, no bullet points.

AVAILABLE PRODUCTS:
{items}

CUSTOMER QUESTION: {question}"""

    reply = groq_client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=[{"role": "user", "content": prompt}]
    )

    return {
        "answer":   reply.choices[0].message.content,
        "products": found
    }
