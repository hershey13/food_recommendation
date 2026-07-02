from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

user_id = recommender.user_preference_index.iloc[0]["user_id"]

scores = recommender._compute_content_scores(user_id)

print("Restaurants scored:", len(scores))

first_id = next(iter(scores))

print("First Restaurant:", first_id)
print("Score:", scores[first_id])
