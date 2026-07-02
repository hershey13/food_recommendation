from sqlalchemy import String, Float, Integer
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class Restaurant(Base):
    __tablename__ = "restaurants"

    business_id: Mapped[str] = mapped_column(String, primary_key=True)

    name: Mapped[str] = mapped_column(String)

    address: Mapped[str] = mapped_column(String)

    city: Mapped[str] = mapped_column(String)

    state: Mapped[str] = mapped_column(String)

    postal_code: Mapped[str] = mapped_column(String)

    latitude: Mapped[float] = mapped_column(Float)

    longitude: Mapped[float] = mapped_column(Float)

    stars: Mapped[float] = mapped_column(Float)

    review_count: Mapped[int] = mapped_column(Integer)

    is_open: Mapped[int] = mapped_column(Integer)

    attributes: Mapped[str] = mapped_column(String, nullable=True)

    categories: Mapped[str] = mapped_column(String)

    hours: Mapped[str] = mapped_column(String, nullable=True)