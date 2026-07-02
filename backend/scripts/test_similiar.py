from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

business_id = recommender.restaurant_feature_index.iloc[0]["business_id"]

similar = recommender.similar_restaurants(
    business_id=business_id,
    top_k=5,
)

print("Restaurant:", business_id)
print()

for restaurant in similar:
    print(restaurant)
