from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

print()

print("FoodRecommender initialized successfully")

print()

print("CF Weight:", recommender.cf_weight)

print("Content Weight:", recommender.content_weight)

print()

print("Known CF Users:", len(recommender.cf_users))

print("Known Restaurants:", len(recommender.business_id_to_feature_row))