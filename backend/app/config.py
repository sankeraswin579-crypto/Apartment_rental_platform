from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    mongodb_url: str = "mongodb://localhost:27017"
    database_name: str = "apartment_rental"

    jwt_secret: str = "development-only-change-me"
    jwt_expire_minutes: int = 60

    frontend_origin: str = "http://localhost:5173"

    # Google Gemini configuration
    gemini_api_key: str = ""
    gemini_model: str = "gemini-2.5-flash"

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )


settings = Settings()