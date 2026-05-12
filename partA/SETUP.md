# Part A — Setup

## Сонгосон API

**Хувилбар 3** — Жижиг өөрийн Express server

| Талбар | Утга |
|--------|------|
| API нэр | Book API |
| Технологи | Node.js + Express |
| Base URL (dev) | `http://localhost:3000` |
| Auth | Байхгүй (auth шаардахгүй) |
| Описание | Номын жагсаалтыг удирдах жижиг REST API. CRUD бүхий 6 endpoint. |

## Endpoint-ийн жагсаалт

| Method | Path | Тайлбар |
|--------|------|---------|
| GET | `/health` | Server амьд эсэхийг шалгах |
| GET | `/books` | Бүх ном авах (query: `?genre=`) |
| GET | `/books/:id` | Нэг ном авах |
| POST | `/books` | Шинэ ном нэмэх (body validation) |
| PUT | `/books/:id` | Ном шинэчлэх |
| DELETE | `/books/:id` | Ном устгах |

## Ажиллуулах заавар

```bash
npm install
npm start
# → Server: http://localhost:3000
```

## Postman Workspace

- Workspace: `F.CSM311 — Lab14`
- Collection: `Ovog — Book API`
- Environment-ууд: `dev`, `staging`, `prod` (зөвхөн `dev` бөглөсөн)
