from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str
    MODEL_PATH: str
    PROCESSED_PATH: str

    TOP_K: int = 10
    DEBUG: bool = True

    class Config:
        env_file = ".env"


settings = Settings()