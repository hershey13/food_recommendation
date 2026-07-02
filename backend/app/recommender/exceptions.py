class ArtifactMissingError(Exception):
    """Raised when a required model artifact is missing."""


class UnknownUserError(Exception):
    """Raised when a user does not exist."""


class UnknownRestaurantError(Exception):
    """Raised when a restaurant does not exist."""