from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

user_id = recommender.user_encoder.classes_[0]
restaurant_id = recommender.restaurant_encoder.classes_[0]

score = recommender._cf_score(
    user_id=user_id,
    business_id=restaurant_id,
)

print(f"User ID: {user_id}")
print(f"Restaurant ID: {restaurant_id}")
print(f"Predicted Rating: {score:.3f}")
