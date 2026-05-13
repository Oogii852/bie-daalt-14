# REFLECTION.md — Бие даалт 14

## 1. Хамгийн их үнэ цэнэтэй assertion аль байсан вэ? Яагаад?

Хамгийн их үнэ цэнэтэй assertion бол **schema validation** буюу response body-ийн бүтцийг шалгах тест байсан. `pm.expect(d).to.have.property('id')`, `pm.expect(d.id).to.be.a('number')` гэх мэт шалгалтууд зөвхөн "200 ирсэн үү" гэдгийг биш, харин буцаж ирсэн өгөгдөл **contract**-д нийцэж байна уу гэдгийг баталгаажуулдаг. Жишээлбэл, хэрэв хэн нэгэн `id`-ийн төрлийг `number`-ээс `string` болгон өөрчилвөл status code 200 хэвээр байх ч frontend code эвдрэх болно. Schema тест л энэ алдааг CI-д барьж авна. Энэ нь "API contract testing"-ийн гол зарчим — integration boundary-г тест хийх нь regression-оос хамгаалдаг.

## 2. Negative test-ийнхаа нэг жишээг дэлгэрэнгүй тайлбарла

`POST /books` руу `{ "genre": "Mystery" }` гэсэн дутуу body явуулах negative test хийсэн. Энэ тест **`title`, `author`, `year` талбарууд байхгүй үед server 400 буцааж, `missing` array-д аль талбар дутуу байгааг тодорхой хэлж чадаж байна уу** гэдгийг шалгана.

Яагаад энэ тест чухал вэ? Хэрэв server validation хийхгүй бол `undefined` утгатай ном database-д орж болно. Client нь 201 авч "амжилттай боллоо" гэж буруу бодоход хүргэнэ. Negative test нь "алдааны гэрэлт зам"-ыг баталгаажуулдаг — зөвхөн happy path хангалтгүй.

## 3. Postman дотор pass болж байсан тест Newman-д fail болсон уу?

Тийм. Эхний туршилтад `{{newBookId}}` хувьсагч Newman-д resolve болоогүй байсан — environment file-ыг `-e` флагтайгаар зааж өгөхөө мартсан учраас. Postman UI дотор active environment автоматаар ашиглагддаг боловч Newman command дотор `--environment` параметрийг заавал дурдах шаардлагатай. Энэ туршлагаас сурсан зүйл: **CI-д push хийхээс өмнө Newman-г local-д бүрэн `-e env.dev.json`-тайгаар туршиж үзэх**.

## 4. Token / Secret-ийг хэрхэн зохицуулсан вэ?

Энэ API-д auth байхгүй тул token шаардлагагүй байсан. Гэхдээ auth шаарддаг API-д ашиглах загварыг дагасан:

- `env.dev.json` болон `env.ci.json` дотор бодит token-ийг **хэзээ ч** бичихгүй.
- Тэдгээрт `"REPLACE_THIS_WITH_REAL_TOKEN"` placeholder ашигладаг.
- CI pipeline-д бодит token-ийг **GitHub Secrets** (`Settings → Secrets → Actions`)-д хадгалж, workflow-д `${{ secrets.API_TOKEN }}` хэлбэрээр inject хийнэ.
- `.gitignore`-д `*.secret.json`, `.env` файлуудыг оруулна.

Энэ "env culture" нь token-ийг git history-д орохоос хамгаалдаг — нэг удаа орсон бол устгасан ч git history-д хэвээр үлддэг гэдгийг санах нь чухал.

## 5. API өөрчлөгдвөл collection-ийн аль хэсэг хамгийн их эвдрэх вэ?

**Chained request-ийн chain** хамгийн эмзэг хэсэг. `POST /books` → `{{newBookId}}` → `PUT` → `DELETE` дараалал нь нэг response-ийн бүтэц өөрчлөгдвөл бүх дараагийн request-ийг эвдэж болно. Жишээлбэл, хэрэв API `id` нэрийн оронд `bookId` буцаавал `pm.environment.set('newBookId', d.id)` нь `undefined` тохируулах болно.

Энэ эрсдлийг бууруулах арга:
- Chain-ийн эхний request-д **`pm.expect(d).to.have.property('id')`** шалгалт нэмж, chain эвдрэх өмнө тест fail болтол.
- Collection-д **schema version** variable хадгалж, API version өөрчлөгдвөл мэдэгдэх.
- Postman-ы "Visualize" tab болон `console.log`-оор chain утгуудыг debug хийх дадлага тогтоох.
