import importlib.util
import os
import secrets
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from uuid import uuid4

from jose import jwt
from pwdlib import PasswordHash

ROOT = Path(__file__).resolve().parents[2]
password_hash = PasswordHash.recommended()


def load_module(name, path):
    if name in sys.modules:
        return sys.modules[name]
    spec = importlib.util.spec_from_file_location(name, path)
    if spec is None or spec.loader is None:
        raise ImportError(f"Cannot load {path}")
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    try:
        spec.loader.exec_module(module)
    except Exception:
        sys.modules.pop(name, None)
        raise
    return module


def get_secret():
    value = os.environ.get("JWT_SECRET_KEY")
    if not value:
        path = ROOT / ".jwt_secret"
        try:
            fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
        except FileExistsError:
            value = path.read_text(encoding="utf-8").strip()
        else:
            value = secrets.token_urlsafe(48)
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                f.write(value)
    if len(value) < 32:
        raise ValueError("JWT_SECRET_KEY must contain at least 32 characters.")
    return value


SECRET = get_secret()


def hash_password(password):
    return password_hash.hash(password)


def verify_password(password, hashed_password):
    return password_hash.verify(password, hashed_password)


def create_access_token(user_id):
    now = datetime.now(timezone.utc)
    claims = {"sub": str(user_id), "iat": now, "exp": now + timedelta(minutes=60), "jti": str(uuid4())}
    return jwt.encode(claims, SECRET, algorithm="HS256")


def decode_access_token(token):
    return jwt.decode(token, SECRET, algorithms=["HS256"],
                      options={"require_exp": True, "require_sub": True, "require_jti": True})
