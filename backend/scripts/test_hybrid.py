from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

user_id = recommender.user_encoder.classes_[0]
business_id = recommender.restaurant_encoder.classes_[0]

cf = recommender._cf_score(
    user_id=user_id,
    business_id=business_id,
)

content = recommender._content_score(
    user_id=user_id,
    business_id=business_id,
)

hybrid = recommender.score(
    user_id=user_id,
    business_id=business_id,
)

print(f"CF Score      : {cf:.3f}")
print(f"Content Score : {content:.3f}")
print(f"Hybrid Score  : {hybrid:.3f}")
