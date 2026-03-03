from app.api.v1.cv.schemas import CVAnalysis, PersonalInfo, Technologies
from .cv_parser import CVParser

class CVService:
  @staticmethod
  async def extract_technologies(file) -> Technologies:
    return await CVParser.extract_technologies(file)
  
  @staticmethod
  async def extract_personal_info(file) -> PersonalInfo:
    return await CVParser.extract_personal_info(file)
  
  @staticmethod
  async def extract_full_analysis(file) -> CVAnalysis:
    return await CVParser.extract_full_analysis(file)