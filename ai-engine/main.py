from fastapi import FastAPI, Request
from pydantic import BaseModel
from deepface import DeepFace
import base64, os

app = FastAPI()

class CompareReq(BaseModel):
    img1: str
    img2: str

@app.get("/")
def health(): return {"status": "IA Ready"}

# --- ENDPOINT 1: VERIFICACIÓN (LOGIN) ---
@app.post("/verify")
async def verify(req: CompareReq):
    p1, p2 = "t1.jpg", "t2.jpg"
    try:
        with open(p1, "wb") as f: f.write(base64.b64decode(req.img1.split(",")[1]))
        with open(p2, "wb") as f: f.write(base64.b64decode(req.img2.split(",")[1]))
        
        res = DeepFace.verify(img1_path=p1, img2_path=p2, enforce_detection=False)
        return {"verified": bool(res["verified"])}
    except Exception as e:
        return {"verified": False, "error": str(e)}
    finally:
        for p in [p1, p2]: 
            if os.path.exists(p): os.remove(p)

# --- ENDPOINT 2: ANÁLISIS DE EMOCIONES (DURANTE EL JUEGO) ---
@app.post("/analyze-emotion")
async def analyze_emotion(request: Request):
    try:
        data = await request.json()
        img_raw = data['image']
        
        # Guardamos temporalmente para analizar
        tmp_path = "emotion_tmp.jpg"
        with open(tmp_path, "wb") as f: 
            f.write(base64.b64decode(img_raw.split(",")[1]))
        
        # Analizamos la emoción
        analysis = DeepFace.analyze(img_path=tmp_path, actions=['emotion'], enforce_detection=False)
        
        os.remove(tmp_path) # Limpiamos
        
        return {"emotion": analysis[0]['dominant_emotion']}
    except Exception as e:
        return {"error": str(e)}