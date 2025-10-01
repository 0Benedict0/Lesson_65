# MongoDB Atlas + Express.js CRUD Integration

Этот проект расширяет предыдущую версию с **чтением данных** и теперь включает полный набор операций CRUD.

## Новая функциональность

### CREATE
- `POST /items/add` — добавить один документ.
  ```json
  { "title": "Новый элемент", "description": "Описание" }
  ```
  Ответ:
  ```json
  { "success": true, "item": { ... } }
  ```

- `POST /items/addMany` — добавить несколько документов.
  ```json
  {
    "items": [
      { "title": "A" },
      { "title": "B", "description": "Описание B" }
    ]
  }
  ```

### READ
- `GET /items/api` — получить список документов.
  Поддерживает проекцию через query-параметр `fields`.
  Пример: `/items/api?fields=title,description`

- `GET /items` — отрендерить страницу со списком.

### UPDATE
- `PUT /items/update/:id` — обновить один документ по `_id`.
  ```json
  { "title": "Обновленное имя" }
  ```

- `PUT /items/updateMany` — обновить несколько документов по фильтру.
  ```json
  {
    "filter": { "title": "A" },
    "update": { "description": "новое описание" }
  }
  ```

- `PUT /items/replace/:id` — заменить документ полностью.
  ```json
  { "title": "Совсем новый", "description": "замена" }
  ```

### DELETE
- `DELETE /items/delete/:id` — удалить один документ по `_id`.

- `DELETE /items/deleteMany` — удалить несколько документов по фильтру.
  ```json
  { "filter": { "title": "A" } }
  ```

## Запуск
- Настройте `.env` с `MONGODB_URI` и `SESSION_SECRET`.
- `npm install`
- `npm run dev`
- Открыть `http://localhost:3000/items`

## Итог
Теперь проект поддерживает:
- Создание (`insertOne`, `insertMany`)
- Чтение (`find`, проекции)
- Обновление (`updateOne`, `updateMany`, `replaceOne`)
- Удаление (`deleteOne`, `deleteMany`)
