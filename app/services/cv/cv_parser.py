from langchain_ollama import ChatOllama
from langchain_community.document_loaders import PyPDFLoader
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
import tempfile
import asyncio
from app.api.v1.cv.schemas import CVAnalysis, PersonalInfo, Technologies, Tech

class CVParser:
  @staticmethod
  async def extract_technologies(file)-> Technologies:
    # Load the PDF file using a temporary file (moved to thread pool)
    def load_pdf_sync():
      with tempfile.NamedTemporaryFile(delete=False) as tmp:
        tmp.write(file.file.read())
        path = tmp.name
      
      cvpdf = PyPDFLoader(path)
      pages = cvpdf.load_and_split()
      return "\n".join([p.page_content for p in pages])
    
    # Execute PDF loading in a separate thread to not block event loop
    full_text = await asyncio.to_thread(load_pdf_sync)
    print("Full CV Text length:", len(full_text))
    
    # Limit text size to avoid long processing times (keep first 8000 chars)
    if len(full_text) > 8000:
      full_text = full_text[:8000] + "\n[...truncated for performance...]"

    # Define the Pydantic model for structured output
    parser = JsonOutputParser(pydantic_object=Technologies)

    # LLM setup with streaming disabled for faster processing
    llm = ChatOllama(model="llama3.2:latest", temperature=0.2, base_url="http://localhost:11434", format="json")
    # structure_llm = llm.with_structured_output(Technologies)

    prompt_message = """
      Extract ALL programming languages, frameworks, and libraries mentioned anywhere in the CV.
      Do NOT include design tools, analytics, cloud platforms, or any non-development software
      (e.g., Figma, Google Tag Manager, Firebase Analytics).

      Return JSON in this exact format:

      {{
        "technologies": [
          {{"name": "Python"}},
          {{"name": "FastAPI"}},
          {{"name": "React"}}
        ]
      }}

      CV content:
      {context}

      {format_instructions}
      """

    prompt_template = PromptTemplate(
      input_variables=["context"], 
      template=prompt_message, 
      partial_variables={"format_instructions": parser.get_format_instructions()})
    

    print("Invoking LLM...")
    print(prompt_template)
    chain = prompt_template | llm | parser

    print("Chain created, invoking...")
    
    try:
      # Invocar LangChain de forma async para no bloquear el event loop
      response_obj = await asyncio.to_thread(chain.invoke, {"context": full_text})
      print(response_obj)
      # Normalizar la salida a lista de objetos Tech
      technologies =[Tech(**tech) for tech in response_obj['technologies']]
    except Exception as e:
      raise ValueError(f"LLM processing failed: {e}")

    return Technologies(technologies=technologies)
  
  @staticmethod
  async def extract_personal_info(file)-> PersonalInfo:
    # Load the PDF file using a temporary file (moved to thread pool)
    def load_pdf_sync():
      with tempfile.NamedTemporaryFile(delete=False) as tmp:
        tmp.write(file.file.read())
        path = tmp.name
      
      cvpdf = PyPDFLoader(path)
      pages = cvpdf.load_and_split()
      return "\n".join([p.page_content for p in pages])
    
    # Execute PDF loading in a separate thread to not block event loop
    full_text = await asyncio.to_thread(load_pdf_sync)
    print("Full CV Text length:", len(full_text))
    
    # Define the Pydantic model for structured output
    parser = JsonOutputParser(pydantic_object=PersonalInfo)
    llm = ChatOllama(model="llama3.2:latest", temperature=0.2, base_url="http://localhost:11434", format="json")

    prompt_message = """
      Extract the candidate's name, email, phone number, and any URLs (e.g., LinkedIn, GitHub) mentioned in the CV.
      Return JSON in this exact format: 
      
      {{
        "name": "Candidate Name",
        "email": "candidate@example.com",
        "phone": "+1234567890",
        "urls": ["https://linkedin.com/in/candidate", ""]
      }}

      CV content:
      {context}

      {format_instructions}
      """
    
    prompt_template = PromptTemplate(
      input_variables=["context"], 
      template=prompt_message, 
      partial_variables={"format_instructions": parser.get_format_instructions()})
    
    chain = prompt_template | llm | parser

    try:
      response_obj = await asyncio.to_thread(chain.invoke, {"context": full_text})
      print(response_obj)
      personal_info = PersonalInfo(**response_obj)
    except Exception as e:
      raise ValueError(f"LLM processing failed: {e}")
    return personal_info
  
  @staticmethod
  async def extract_full_analysis(file)-> CVAnalysis:
    """
    Extract both personal info and technologies from CV in a single call.
    Loads PDF once and processes both extractions in parallel for efficiency.
    """
    # Load the PDF file once using a temporary file (moved to thread pool)
    def load_pdf_sync():
      with tempfile.NamedTemporaryFile(delete=False) as tmp:
        tmp.write(file.file.read())
        path = tmp.name
      
      cvpdf = PyPDFLoader(path)
      pages = cvpdf.load_and_split()
      return "\n".join([p.page_content for p in pages])
    
    # Execute PDF loading in a separate thread to not block event loop
    full_text = await asyncio.to_thread(load_pdf_sync)
    print("Full CV Text length:", len(full_text))
    
    # Limit text size for technologies extraction
    full_text_tech = full_text[:8000] + "\n[...truncated for performance...]" if len(full_text) > 8000 else full_text
    
    # Helper function to extract technologies with the loaded text
    async def extract_tech_from_text(text):
      parser = JsonOutputParser(pydantic_object=Technologies)
      llm = ChatOllama(model="llama3.2:latest", temperature=0.2, base_url="http://localhost:11434", format="json")
      
      prompt_message = """
      Extract ALL programming languages, frameworks, and libraries mentioned anywhere in the CV.
      Do NOT include design tools, analytics, cloud platforms, or any non-development software
      (e.g., Figma, Google Tag Manager, Firebase Analytics).

      Return JSON in this exact format:

      {{
        "technologies": [
          {{"name": "Python"}},
          {{"name": "FastAPI"}},
          {{"name": "React"}}
        ]
      }}

      CV content:
      {context}

      {format_instructions}
      """
      
      prompt_template = PromptTemplate(
        input_variables=["context"], 
        template=prompt_message, 
        partial_variables={"format_instructions": parser.get_format_instructions()})
      
      chain = prompt_template | llm | parser
      response_obj = await asyncio.to_thread(chain.invoke, {"context": text})
      technologies = [Tech(**tech) for tech in response_obj['technologies']]
      return Technologies(technologies=technologies)
    
    # Helper function to extract personal info with the loaded text
    async def extract_personal_from_text(text):
      parser = JsonOutputParser(pydantic_object=PersonalInfo)
      llm = ChatOllama(model="llama3.2:latest", temperature=0.2, base_url="http://localhost:11434", format="json")
      
      prompt_message = """
      Extract the candidate's name, profession, email, phone number, and any URLs (e.g., LinkedIn, GitHub) mentioned in the CV.
      Return JSON in this exact format: 
      
      {{
        "name": "Candidate Name",
        "email": "candidate@example.com",
        "phone": "+1234567890",
        "urls": ["https://linkedin.com/in/candidate", ""],
        "profession": "Candidate Profession"
      }}

      CV content:
      {context}

      {format_instructions}
      """
      
      prompt_template = PromptTemplate(
        input_variables=["context"], 
        template=prompt_message, 
        partial_variables={"format_instructions": parser.get_format_instructions()})
      
      chain = prompt_template | llm | parser
      response_obj = await asyncio.to_thread(chain.invoke, {"context": text})
      return PersonalInfo(**response_obj)
    
    # Run both extractions in parallel
    print("Running parallel extractions...")
    try:
      personal_info, technologies = await asyncio.gather(
        extract_personal_from_text(full_text),
        extract_tech_from_text(full_text_tech)
      )
      print("Both extractions completed successfully")
    except Exception as e:
      raise ValueError(f"LLM processing failed: {e}")
    
    return CVAnalysis(personal_info=personal_info, technologies=technologies.technologies)