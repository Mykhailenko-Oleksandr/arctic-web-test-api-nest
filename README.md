# Arctic Web Test API (NestJS)

## 📌 Опис

Backend‑сервіс на NestJS для керування Snippet‑ами. Реалізовано:

- CRUD API (створення, читання, оновлення, видалення)
- Валідація DTO через class-validator
- Обробка помилок (400 Bad Request, 404 Not Found)
- Пагінація (page, limit)
- Пошук по title/content через параметр q
- Фільтр по тегу через параметр tag

## 🚀 Запуск локально

1. Клонувати репозиторій і перейти в нього

```bash
git clone https://github.com/Mykhailenko-Oleksandr/arctic-web-test-api-nest
cd arctic-web-test-api-nest
```

2.  Встановити залежності

```bash
npm install
```

3. Створи файл .env у корені проєкту.
   Приклад: .env.example

   ```bash
   MONGO_URL = mongodb+srv:// ... (Ваш mongo_url)
   PORT = 3000 (Ваш port)
   ```

````

4. Запустити проєкт

- У dev‑режимі

```bash
npm run start:dev
````

- У debug‑режимі

```bash
npm run start:debug
```

## 📡 API приклади

1. Отримати всі Snippets (з пагінацією, пошуком, фільтром)

```bash
GET /snippets?page=1&limit=10&q=test&tag=Work
```

2. Отримати один Snippet

```bash
GET /snippets/:id
```

3. Створити Snippet

```bash
POST /snippets
Content-Type: application/json

{
  "title": "My Note",
  "content": "This is a test snippet",
  "type": "Note",
  "tag": ["Work"]
}
```

4. Оновити Snippet

```bash
PATCH /snippets/:id
Content-Type: application/json

{
  "title": "Updated Note",
  "content": "Updated content",
  "type": "Note",
  "tag": ["Personal"]
}
```

5. Видалити Snippet

```bash
DELETE /snippets/:id
```

## 🛠️ Білд і запуск у продакшн‑режимі

1. Зібрати білд

```bash
npm run build
```

2. Запустити білд у продакшн‑режимі

```bash
npm run start:prod

```

## 🌐 Тестовий деплой

Демо‑версія доступна за посиланням:

Render: ([arctic-web-test-api-nest.onrender.com](https://arctic-web-test-api-nest.onrender.com))
