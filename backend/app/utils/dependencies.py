from fastapi import Depends
from app.utils.security import get_current_user


async def get_user(current_user=Depends(get_current_user)):
    return current_user
