"""Auth router: login and get current user."""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.database import get_db
from app.core.security import create_access_token, decode_access_token, verify_password
from app.schemas import LoginRequest, TokenResponse
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

router = APIRouter()
bearer_scheme = HTTPBearer()


@router.post("/login", response_model=TokenResponse)
async def login(credentials: LoginRequest, db: AsyncSession = Depends(get_db)):
    """Authenticate admin and return a JWT token."""
    if (
        credentials.username != settings.ADMIN_USERNAME
        or not verify_password(credentials.password, _get_admin_hash())
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )
    token = create_access_token({"sub": credentials.username, "role": "admin"})
    return TokenResponse(access_token=token)


@router.get("/me")
async def get_current_user(creds: HTTPAuthorizationCredentials = Depends(bearer_scheme)):
    """Return current authenticated user info."""
    payload = decode_access_token(creds.credentials)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    return {"username": payload.get("sub"), "role": payload.get("role")}


def _get_admin_hash() -> str:
    """Return bcrypt hash of admin password (hashed at runtime for dev simplicity)."""
    from app.core.security import hash_password
    # In production, store this hash in DB/env, not computed each call.
    return hash_password(settings.ADMIN_PASSWORD)


# ── Dependency: require admin role ────────────────────────────────────────────
async def require_admin(creds: HTTPAuthorizationCredentials = Depends(bearer_scheme)) -> dict:
    payload = decode_access_token(creds.credentials)
    if not payload or payload.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return payload
