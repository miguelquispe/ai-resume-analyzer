from fastapi import UploadFile
from app.services.cv.cv_service import CVService
from .schemas import CVAnalysis, PersonalInfo, Technologies

class CVController:
  async def extract_technologies(self, file: UploadFile) -> Technologies:
    return await CVService.extract_technologies(file)
  
  async def extract_personal_info(self, file: UploadFile) -> PersonalInfo:
    return await CVService.extract_personal_info(file)
  
  async def extract_full_analysis(self, file: UploadFile) -> CVAnalysis:
    return await CVService.extract_full_analysis(file)