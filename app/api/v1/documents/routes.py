from fastapi import APIRouter, UploadFile, File, Depends

router = APIRouter(
    prefix="/documents",
    tags=["Documents"],
)