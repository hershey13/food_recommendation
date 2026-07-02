from dataclasses import dataclass


@dataclass
class Recommendation:
    business_id: str
    name: str
    city: str
    avg_stars: float
    review_count: int
    score: float


@dataclass
class DishRecommendation:
    dish: str
    score: float
