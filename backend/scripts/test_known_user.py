from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

known_user = recommender.user_encoder.classes_[0]

print(recommender._is_known_user(known_user))

print(recommender._is_known_user("this-user-does-not-exist"))
