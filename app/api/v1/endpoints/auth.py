from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Response
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer, OAuth2PasswordRequestForm
from jose import JWTError
from pydantic import ValidationError

from app.services.auth_service import (
    User, RevokedToken, get_db, RegisterRequest, LoginRequest, UserResponse, LoginResponse,
    register_user, authenticate_user,
)
from app.core.security import decode_access_token

router = APIRouter(prefix="/auth", tags=["Auth"])
bearer = HTTPBearer(auto_error=False)


def unauthorized():
    return HTTPException(status_code=401, detail="Invalid or expired access token.",
                         headers={"WWW-Authenticate": "Bearer"})


def get_claims(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)):
    if credentials is None:
        raise unauthorized()
    try:
        claims = decode_access_token(credentials.credentials)
        if not isinstance(claims.get("sub"), str) or not claims["sub"].isdigit():
            raise unauthorized()
        if not isinstance(claims.get("jti"), str) or not claims["jti"]:
            raise unauthorized()
        return claims
    except (JWTError, ValueError, TypeError):
        raise unauthorized()


def get_current_user(claims=Depends(get_claims), db=Depends(get_db)):
    if db.get(RevokedToken, claims["jti"]) is not None:
        raise unauthorized()
    user = db.get(User, int(claims["sub"]))
    if user is None:
        raise unauthorized()
    return user


@router.post("/register", response_model=UserResponse, status_code=201)
def register(payload: RegisterRequest, db=Depends(get_db)):
    return register_user(payload, db)


@router.post("/login", response_model=LoginResponse)
def login(payload: OAuth2PasswordRequestForm = Depends(), db=Depends(get_db)):
    try:
        credentials = LoginRequest(email=payload.username, password=payload.password)
    except ValidationError:
        raise HTTPException(status_code=401, detail="Invalid email or password.",
                            headers={"WWW-Authenticate": "Bearer"})
    return authenticate_user(credentials, db)


@router.get("/me", response_model=UserResponse)
def me(user=Depends(get_current_user)):
    return user


@router.post("/logout", status_code=204)
def logout(claims=Depends(get_claims), user=Depends(get_current_user), db=Depends(get_db)):
    db.add(RevokedToken(jti=claims["jti"], expires_at=datetime.fromtimestamp(claims["exp"], timezone.utc)))
    db.commit()
    return Response(status_code=204)
