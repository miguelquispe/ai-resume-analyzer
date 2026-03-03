from pydantic import BaseModel
from typing import List

class Tech(BaseModel):
    name: str

class Technologies(BaseModel):
    technologies: List[Tech]

class PersonalInfo(BaseModel):
    name: str
    email: str
    phone: str
    profession: str
    urls: List[str]

class CVAnalysis(BaseModel):
    personal_info: PersonalInfo
    technologies: List[Tech]
