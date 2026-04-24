FROM python:3.9-slim
RUN apt-get update && apt-get install -y libgl1 libglib2.0-0 curl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
RUN pip install fastapi uvicorn deepface tf-keras==2.15.0 tensorflow==2.15.0 opencv-python-headless
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "5000"]