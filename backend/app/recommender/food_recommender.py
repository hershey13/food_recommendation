from app.recommender.loader import ArtifactLoader
from sklearn.metrics.pairwise import cosine_similarity
from typing import Optional
import numpy as np
from app.recommender.models import (
    Recommendation,
    DishRecommendation,
)


class FoodRecommender:
    """
    Production recommendation engine.

    This class contains only recommendation logic.
    It does not load files from disk or interact with the database.
    """

    def __init__(self, loader: ArtifactLoader):
        self.loader = loader

        # --------------------------------------------------
        # Configuration
        # --------------------------------------------------

        self.config = loader.config

        self.cf_weight = self.config["cf_weight"]
        self.content_weight = self.config["content_weight"]

        # --------------------------------------------------
        # Models
        # --------------------------------------------------

        self.svd_model = loader.svd_model

        # --------------------------------------------------
        # Encoders
        # --------------------------------------------------

        self.user_encoder = loader.user_encoder
        self.restaurant_encoder = loader.restaurant_encoder

        self.dish_encoder = loader.dish_encoder
        self.restaurant_dish_encoder = loader.restaurant_dish_encoder

        # --------------------------------------------------
        # Feature matrices
        # --------------------------------------------------

        self.restaurant_feature_matrix = loader.restaurant_feature_matrix
        self.user_preference_matrix = loader.user_preference_matrix
        self.restaurant_dish_matrix = loader.restaurant_dish_matrix

        self.restaurant_combined_similarity = loader.restaurant_combined_similarity

        # --------------------------------------------------
        # DataFrames
        # --------------------------------------------------

        self.restaurant_feature_index = loader.restaurant_feature_index
        self.user_preference_index = loader.user_preference_index
        self.restaurants_df = loader.restaurants_df

        # --------------------------------------------------
        # Lookup dictionaries
        # --------------------------------------------------
        self.business_id_to_feature_row = loader.business_id_to_feature_row

        self.user_id_to_preference_row = loader.user_id_to_preference_row

        self.cf_users = loader.cf_users

        self.cf_restaurants = loader.cf_restaurants

        self.dish_restaurants = loader.dish_restaurants

        self.restaurants_by_id = loader.restaurants_by_id

    def _cf_score(
        self,
        user_id: str,
        business_id: str,
    ):
        """
        Predict a rating using the trained SVD model.

        Returns
        -------
        float
            Predicted rating on a 1-5 scale.

        None
            If the user or restaurant was not part of the
            collaborative filtering training data.
        """

        if user_id not in self.cf_users:
            return None

        if business_id not in self.cf_restaurants:
            return None

        encoded_user = self.user_encoder.transform([user_id])[0]

        encoded_restaurant = self.restaurant_encoder.transform([business_id])[0]

        prediction = self.svd_model.predict(
            encoded_user,
            encoded_restaurant,
        )

        return float(prediction.est)

    def _content_score(
        self,
        user_id: str,
        business_id: str,
    ) -> Optional[float]:
        """
        Content-based score using cosine similarity between:
        - user preference vector
        - restaurant feature vector
        """

        user_row = self.user_id_to_preference_row.get(user_id)
        restaurant_row = self.business_id_to_feature_row.get(business_id)

        if user_row is None or restaurant_row is None:
            return None

        user_vector = self.user_preference_matrix[user_row].reshape(1, -1)

        restaurant_vector = self.restaurant_feature_matrix[restaurant_row, 3:].reshape(
            1, -1
        )

        similarity = cosine_similarity(user_vector, restaurant_vector)[0, 0]

        return float(1 + 4 * similarity)

    def score(
        self,
        user_id: str,
        business_id: str,
    ) -> Optional[float]:
        """
        Compute the final hybrid recommendation score.

        The score combines collaborative filtering and content-based
        predictions using the weights selected during Phase 4.

        Returns None only if neither model can produce a score.
        """

        cf_score = self._cf_score(
            user_id=user_id,
            business_id=business_id,
        )

        content_score = self._content_score(
            user_id=user_id,
            business_id=business_id,
        )

        if cf_score is not None and content_score is not None:
            return self.cf_weight * cf_score + self.content_weight * content_score

        if cf_score is not None:
            return cf_score

        if content_score is not None:
            return content_score

        return None

    def _build_recommendation(
        self,
        business_id: str,
        score: float,
    ) -> Recommendation:
        """
        Build a Recommendation object from a business ID.
        """

        row = self.restaurants_by_id.loc[business_id]

        return Recommendation(
            business_id=business_id,
            name=row["name"],
            city=row["city"],
            avg_stars=float(row["stars"]),
            review_count=int(row["review_count"]),
            score=float(score),
        )

    def _cold_start_popular(
        self,
        top_k: int,
        exclude_ids: set[str] | None = None,
        cuisine_filter: Optional[str] = None,
    ) -> list[Recommendation]:
        """
        Recommend popular restaurants for users with no history.
        """
        exclude_ids = exclude_ids or set()

        restaurants = self.restaurants_df

        restaurants = restaurants[~restaurants["business_id"].isin(exclude_ids)]

        if cuisine_filter is not None:

            restaurants = restaurants[
                restaurants["categories"].str.contains(
                    cuisine_filter,
                    case=False,
                    na=False,
                    regex=False,
                )
            ]

        restaurants = restaurants.copy()

        restaurants["popularity_score"] = restaurants["stars"] * np.log1p(
            restaurants["review_count"]
        )

        restaurants = restaurants.sort_values(
            "popularity_score",
            ascending=False,
        )

        restaurants = restaurants.head(top_k)

        return [
            self._build_recommendation(
                row.business_id,
                row.popularity_score,
            )
            for row in restaurants.itertuples()
        ]

    def _is_known_user(
        self,
        user_id: str,
    ) -> bool:
        """
        Return True if the user exists in either the
        collaborative filtering model or the
        content-based preference matrix.
        """

        return user_id in self.cf_users or user_id in self.user_id_to_preference_row

    def _compute_content_scores(
        self,
        user_id: str,
    ) -> dict[str, float]:
        """
        Compute content-based scores for every restaurant using a
        single vectorized cosine similarity operation.

        Returns
        -------
        dict[str, float]
            Mapping of business_id -> content score.
        """

        user_row = self.user_id_to_preference_row.get(user_id)

        if user_row is None:
            return {}

        user_vector = self.user_preference_matrix[user_row].reshape(1, -1)

        restaurant_vectors = self.restaurant_feature_matrix[:, 3:]

        similarities = cosine_similarity(
            user_vector,
            restaurant_vectors,
        ).flatten()

        scores = 1 + (4 * similarities)

        business_ids = self.restaurant_feature_index["business_id"]

        return dict(zip(business_ids, scores))

    def recommend_restaurants(
        self,
        user_id: str,
        top_k: int = 10,
        exclude_ids: Optional[list[str]] = None,
        cuisine_filter: Optional[str] = None,
    ) -> list[Recommendation]:
        """
        Generate restaurant recommendations using the hybrid model.
        """

        exclude_set = set(exclude_ids or [])

        # --------------------------------------------------
        # Cold-start
        # --------------------------------------------------

        if not self._is_known_user(user_id):
            return self._cold_start_popular(
                top_k=top_k,
                exclude_ids=exclude_set,
                cuisine_filter=cuisine_filter,
            )

        # --------------------------------------------------
        # Content candidate generation
        # --------------------------------------------------

        content_scores = self._compute_content_scores(user_id)

        candidates = []

        for business_id, score in content_scores.items():

            if business_id in exclude_set:
                continue

            if cuisine_filter is not None:

                row = self.restaurants_by_id.loc[business_id]

                categories = str(row["categories"])

                if cuisine_filter.lower() not in categories.lower():
                    continue

            candidates.append((business_id, score))

        candidates.sort(
            key=lambda x: x[1],
            reverse=True,
        )

        # --------------------------------------------------
        # Keep strongest candidates
        # --------------------------------------------------

        candidate_pool = candidates[:300]

        # --------------------------------------------------
        # Hybrid reranking
        # --------------------------------------------------

        scored = []

        has_cf = user_id in self.cf_users

        for business_id, content_score in candidate_pool:

            final_score = content_score

            if has_cf:

                cf_score = self._cf_score(
                    user_id=user_id,
                    business_id=business_id,
                )

                if cf_score is not None:
                    final_score = (
                        self.cf_weight * cf_score + self.content_weight * content_score
                    )

            scored.append(
                (
                    business_id,
                    final_score,
                )
            )

        scored.sort(
            key=lambda x: x[1],
            reverse=True,
        )

        return [
            self._build_recommendation(
                business_id,
                score,
            )
            for business_id, score in scored[:top_k]
        ]

    def recommend_dishes(
        self,
        business_id: str,
        top_k: int = 5,
    ) -> list[DishRecommendation]:
        """
        Recommend the most representative dishes for a restaurant.

        Dish scores were generated during preprocessing from
        review text using weighted mention counts.
        """

        if business_id not in self.dish_restaurants:
            return []

        row_index = self.restaurant_dish_encoder.transform([business_id])[0]

        row = self.restaurant_dish_matrix[row_index].toarray().flatten()

        if row.sum() == 0:
            return []

        top_indices = row.argsort()[::-1][:top_k]

        dishes = []

        for index in top_indices:

            if row[index] <= 0:
                continue

            dish = self.dish_encoder.inverse_transform([index])[0]

            dishes.append(
                DishRecommendation(
                    dish=dish,
                    score=float(row[index]),
                )
            )

        return dishes

    def similar_restaurants(
        self,
        business_id: str,
        top_k: int = 5,
    ) -> list[Recommendation]:
        """
        Return restaurants similar to the given restaurant using the
        precomputed similarity matrix.
        """

        if business_id not in self.business_id_to_feature_row:
            return []

        row_index = self.business_id_to_feature_row[business_id]

        similarities = self.restaurant_combined_similarity[row_index]

        top_indices = similarities.argsort()[::-1]

        recommendations = []

        for index in top_indices:

            if index == row_index:
                continue

            similar_business_id = self.restaurant_feature_index.iloc[index][
                "business_id"
            ]

            similarity_score = float(similarities[index])

            recommendations.append(
                self._build_recommendation(
                    similar_business_id,
                    similarity_score,
                )
            )

            if len(recommendations) >= top_k:
                break

        return recommendations
