from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

user_id = recommender.user_preference_index.iloc[0]["user_id"]
business_id = recommender.restaurant_feature_index.iloc[0]["business_id"]

score = recommender._content_score(user_id, business_id)

print("User:", user_id)
print("Restaurant:", business_id)
print("Content Score:", score)
