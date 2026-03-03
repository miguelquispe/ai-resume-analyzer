from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from .schemas import CVAnalysis, Technologies, PersonalInfo
from .controller import CVController

router = APIRouter(
    prefix="/cv",
    tags=["CV"],
)

controller = CVController()

@router.post("/technologies",response_model=Technologies, summary="Extract technologies from CV")
async def extract_technologies(file: UploadFile = File(...)):
  # 1️⃣ Validar que sea un PDF por MIME
  if file.content_type != "application/pdf" :
    raise HTTPException(status_code=400, detail="File must be a PDF")
    
  if not file.filename.endswith(('.pdf')):
    raise HTTPException(status_code=400, detail="Invalid file type. Only PDF and DOCX are supported.")
  
  try:
    technologies = await controller.extract_technologies(file)
    return technologies
  except ValueError as e:
    # Errores específicos del parser
    raise HTTPException(status_code=422, detail=str(e))
  except Exception as e:
    return JSONResponse(
      status_code=500, content={"error": "Internal server error", "details": str(e)})

@router.post("/personal-info", response_model=PersonalInfo, summary="Extract personal info from CV")
async def extract_personal_info(file: UploadFile = File(...)):
  if file.content_type != "application/pdf" :
    raise HTTPException(status_code=400, detail="File must be a PDF")
    
  if not file.filename.endswith(('.pdf')):
    raise HTTPException(status_code=400, detail="Invalid file type. Only PDF and DOCX are supported.")
  
  try:
    personal_info = await controller.extract_personal_info(file)
    return personal_info
  except ValueError as e:
    raise HTTPException(status_code=422, detail=str(e))
  except Exception as e:
    return JSONResponse(
      status_code=500, content={"error": "Internal server error", "details": str(e)})

@router.post("/analyze", response_model=CVAnalysis, summary="Extract all information from CV")
async def extract_full_analysis(file: UploadFile = File(...)):
  """Extract both personal information and technologies from CV in a single optimized call"""
  if file.content_type != "application/pdf" :
    raise HTTPException(status_code=400, detail="File must be a PDF")
    
  if not file.filename.endswith(('.pdf')):
    raise HTTPException(status_code=400, detail="Invalid file type. Only PDF and DOCX are supported.")
  
  try:
    analysis = await controller.extract_full_analysis(file)
    return analysis
  except ValueError as e:
    raise HTTPException(status_code=422, detail=str(e))
  except Exception as e:
    return JSONResponse(
      status_code=500, content={"error": "Internal server error", "details": str(e)})