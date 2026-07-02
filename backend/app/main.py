from fastapi import FastAPI

app = FastAPI(
    title="Food Recommendation API",
    description="Hybrid AI-powered restaurant recommendation system",
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "Food Recommendation API is running!"
    }