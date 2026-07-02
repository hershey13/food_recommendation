from app.recommender.loader import ArtifactLoader
from app.recommender.food_recommender import FoodRecommender

loader = ArtifactLoader()
loader.load_all()

recommender = FoodRecommender(loader)

business_id = recommender.restaurant_dish_encoder.classes_[0]

dishes = recommender.recommend_dishes(
    business_id=business_id,
    top_k=5,
)

print(f"Restaurant: {business_id}")
print()

for dish in dishes:
    print(dish)
