from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

user_id = recommender.user_encoder.classes_[0]

recommendations = recommender.recommend_restaurants(
    user_id=user_id,
    top_k=5,
)

print("Number of recommendations:", len(recommendations))

for recommendation in recommendations:
    print(recommendation)
