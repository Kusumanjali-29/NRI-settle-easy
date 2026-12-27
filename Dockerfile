FROM node:24-slim AS frontend

WORKDIR /app

COPY package-lock.json package.json ./

RUN npm install --include=optional

COPY src ./src
COPY public ./public
COPY index.html vite.config.js ./

RUN npm run build


FROM python:3.12-slim

WORKDIR /app/backend

COPY backend/requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ .

COPY --from=frontend /app/dist /app/dist

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
