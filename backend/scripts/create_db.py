from app.core.database import Base
from app.core.database import engine

import app.models.restaurant
import app.models.user
import app.models.rating

Base.metadata.create_all(bind=engine)

print("Database created successfully!")