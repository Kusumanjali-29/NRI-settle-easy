from contextlib import asynccontextmanager
from datetime import datetime, timezone

from fastapi import Depends, FastAPI, HTTPException, Response
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import JWTError

from app.services.auth_service import (
    User, RevokedToken, get_db, init_db, RegisterRequest, LoginRequest,
    UserResponse, LoginResponse, register_user, authenticate_user,
)
from app.core.security import decode_access_token


@asynccontextmanager
async def lifespan(app):
    init_db()
    yield


app = FastAPI(title="Authentication API", lifespan=lifespan)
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


@app.post("/api/v1/auth/register", response_model=UserResponse, status_code=201)
def register(payload: RegisterRequest, db=Depends(get_db)):
    return register_user(payload, db)


@app.post("/api/v1/auth/login", response_model=LoginResponse)
def login(payload: LoginRequest, db=Depends(get_db)):
    return authenticate_user(payload, db)


@app.get("/api/v1/auth/me", response_model=UserResponse)
def me(user=Depends(get_current_user)):
    return user


@app.post("/api/v1/auth/logout", status_code=204)
def logout(claims=Depends(get_claims), user=Depends(get_current_user), db=Depends(get_db)):
    db.add(RevokedToken(jti=claims["jti"], expires_at=datetime.fromtimestamp(claims["exp"], timezone.utc)))
    db.commit()
    return Response(status_code=204)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)


