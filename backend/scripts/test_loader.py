from app.recommender.loader import ArtifactLoader

loader = ArtifactLoader()

loader.load_all()

print("\nSummary")

print("Model Type:", loader.config["model_type"])

print(
    "Restaurant Feature Matrix:",
    loader.restaurant_feature_matrix.shape
)

print(
    "User Preference Matrix:",
    loader.user_preference_matrix.shape
)

print(
    "Restaurant Count:",
    len(loader.restaurants_df)
)