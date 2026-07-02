from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

recommendations = recommender._cold_start_popular(
    top_k=5,
    exclude_ids=set(),
)

for restaurant in recommendations:
    print(restaurant)
