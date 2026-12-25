"""Ownership checks for user-scoped resources.

Authentication itself is handled by the team's auth module; this helper keeps
the relocation endpoints scoped to the caller's ``user_id`` when supplied.
"""


def is_owner(plan_user_id: str, caller_user_id: str | None) -> bool:
    return caller_user_id is None or plan_user_id == caller_user_id
