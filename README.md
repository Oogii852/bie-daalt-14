# Бие даалт 14 — API Testing with Postman + Newman

F.CSM311 Программ хангамжийн бүтээлт — Lab 14

## Хэрэгсэл

- Node.js 20+
- npm
- Postman Desktop App
- Newman CLI

## Эхлүүлэх

### 1. Server ажиллуулах

```bash
npm install
npm start
# Server: http://localhost:3000
```

### 2. Эрүүл мэндийг шалгах

```bash
curl http://localhost:3000/health
```

### 3. Newman-аар тест ажиллуулах (local)

```bash
npm install -g newman newman-reporter-htmlextra

newman run postman/collection.json \
  -e postman/env.dev.json \
  --reporters cli,htmlextra \
  --reporter-htmlextra-export reports/api.html
```

### 4. HTML тайлан харах

```
reports/api.html  ←  browser-т нээнэ
```

## Endpoint-ийн жагсаалт

| Method | URL | Тайлбар |
|--------|-----|---------|
| GET | `/health` | Server status |
| GET | `/books` | Бүх ном |
| GET | `/books/:id` | Нэг ном |
| POST | `/books` | Шинэ ном үүсгэх |
| PUT | `/books/:id` | Ном шинэчлэх |
| DELETE | `/books/:id` | Ном устгах |

## POST /books — Body дүрэм

```json
{
  "title": "string (заавал)",
  "author": "string (заавал)",
  "year": "number 1000–2025 (заавал)",
  "genre": "string (сонгомол)"
}
```

Дутуу талбар → `400 Bad Request`

## GitHub Actions CI

`main` branch руу push хийхэд автоматаар Newman тест ажиллана.
Тайланг `Actions → api-test-report` artifact-аас татаж авна.

## Repo бүтэц

```
bie-daalt-14/
├── .github/workflows/api-tests.yml
├── partA/
│   ├── SETUP.md
│   └── screenshot.png
├── postman/
│   ├── collection.json
│   ├── env.dev.json
│   └── env.ci.json
├── reports/
│   └── api.html
├── server/
│   └── index.js
├── package.json
├── README.md
└── REFLECTION.md
```
