from pathlib import Path
import json
import pickle
import numpy as np
import pandas as pd
import scipy.sparse as sp
from surprise import dump as surprise_dump

from app.core.config import settings
from app.recommender.exceptions import ArtifactMissingError


class ArtifactLoader:
    """
    Loads and validates all recommendation artifacts.
    """

    def __init__(self):
        self.models_path = Path(settings.MODEL_PATH)
        self.processed_path = Path(settings.PROCESSED_PATH)

        print("Initializing ArtifactLoader...")

        self._validate_paths()

        print("Artifact directories found.")

    # ==========================================================
    # Path helpers
    # ==========================================================

    def model_file(self, filename: str) -> Path:
        path = self.models_path / filename
        if not path.exists():
            raise ArtifactMissingError(f"Missing model artifact: {path}")
        return path

    def processed_file(self, filename: str) -> Path:
        path = self.processed_path / filename
        if not path.exists():
            raise ArtifactMissingError(f"Missing processed artifact: {path}")
        return path

    # ==========================================================
    # Validation
    # ==========================================================

    def _validate_paths(self):
        if not self.models_path.exists():
            raise ArtifactMissingError(
                f"Models directory not found: {self.models_path}"
            )

        if not self.processed_path.exists():
            raise ArtifactMissingError(
                f"Processed directory not found: {self.processed_path}"
            )

    # ==========================================================
    # Load helpers
    # ==========================================================

    def load_json(self, filename: str):
        with open(self.model_file(filename), "r") as f:
            return json.load(f)

    def load_pickle(self, filename: str):
        with open(self.processed_file(filename), "rb") as f:
            return pickle.load(f)

    def load_numpy(
        self,
        filename: str,
        model: bool = False,
    ):
        """
        Load a NumPy array from either the models or processed directory.
        """

        if model:
            path = self.model_file(filename)
        else:
            path = self.processed_file(filename)

        return np.load(path, allow_pickle=False)

    def load_sparse(self, filename: str):
        return sp.load_npz(self.processed_file(filename))

    def load_csv(self, filename: str):
        return pd.read_csv(self.processed_file(filename))

    def load_svd(self):
        _, model = surprise_dump.load(self.model_file("svd_model.pkl"))
        return model

    # ==========================================================
    # Load all artifacts
    # ==========================================================

    def load_all(self):
        print("\nLoading recommendation artifacts...\n")

        # ----------------------------
        # Config
        # ----------------------------
        self.config = self.load_json("model_config.json")
        print("Configuration loaded.")

        # ----------------------------
        # Model
        # ----------------------------
        self.svd_model = self.load_svd()
        print("SVD model loaded.")

        # ----------------------------
        # Encoders
        # ----------------------------
        self.user_encoder = self.load_pickle("user_encoder.pkl")
        self.restaurant_encoder = self.load_pickle("restaurant_encoder.pkl")
        self.dish_encoder = self.load_pickle("dish_encoder.pkl")
        self.restaurant_dish_encoder = self.load_pickle("restaurant_dish_encoder.pkl")
        print("Encoders loaded.")

        # ----------------------------
        # Matrices
        # ----------------------------
        self.restaurant_feature_matrix = self.load_numpy(
            "restaurant_feature_matrix.npy"
        )

        self.user_preference_matrix = self.load_numpy("user_preference_matrix.npy")

        self.restaurant_dish_matrix = self.load_sparse("restaurant_dish_matrix.npz")
        self.restaurant_combined_similarity = self.load_numpy(
            "restaurant_combined_similarity.npy",
            model=True,
        )
        print("Feature matrices loaded.")

        # ----------------------------
        # CSVs
        # ----------------------------
        self.restaurant_feature_index = self.load_csv("restaurant_feature_index.csv")

        self.user_preference_index = self.load_csv("user_preference_index.csv")

        self.restaurants_df = self.load_csv("restaurants.csv")

        print("CSV files loaded.")

        # ----------------------------
        # Lookup tables
        # ----------------------------
        self.business_id_to_feature_row = {
            business_id: idx
            for idx, business_id in enumerate(
                self.restaurant_feature_index["business_id"]
            )
        }

        self.user_id_to_preference_row = {
            user_id: idx
            for idx, user_id in enumerate(self.user_preference_index["user_id"])
        }

        print("Restaurant similarity matrix loaded.")

        self.cf_users = set(self.user_encoder.classes_)
        self.cf_restaurants = set(self.restaurant_encoder.classes_)
        self.dish_restaurants = set(self.restaurant_dish_encoder.classes_)
        self.restaurants_by_id = self.restaurants_df.set_index("business_id")

        print("Lookup tables created.")
        print("All recommendation artifacts loaded successfully.")
