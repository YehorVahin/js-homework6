# Калькулятор калорій та унікальні імена користувачів

## Мета

Навчитися працювати з колекціями `Map` і `Set` та захищати дані класу приватними полями, щоб вони змінювалися лише через методи.

## Технології

- JavaScript (ES2022): класи, приватні поля `#`, `Map`, `Set`
- Node.js 12 або новіший
- HTML (необов'язково, для запуску в браузері)

## Запуск

```bash
node main.js
```

Або відкрити `index.html` у браузері та переглянути консоль.

## Класи

### CalorieCalculator (`Map`)

| Метод | Результат |
| --- | --- |
| `addProduct(productName, calories)` | `true` після збереження, `false` для порожньої назви або некоректної калорійності. Для наявного продукту оновлює значення |
| `getProductCalories(name)` | калорійність або рядок `Product not found` |
| `removeProduct(name)` | `true`, якщо продукт видалено, `false`, якщо його не було |

### UniqueUsernames (`Set`)

| Метод | Результат |
| --- | --- |
| `addUser(username)` | `true` лише для нового непорожнього імені |
| `exists(username)` | `true`, якщо ім'я збережено, інакше `false` |
| `count()` | кількість унікальних імен |

Усі методи, що приймають назву або ім'я, прибирають крайові пробіли. Регістр літер враховується: `Apple` і `apple` – різні назви.

## Сценарії та очікувані результати

### CalorieCalculator

| Сценарій | Виклик | Результат |
| --- | --- | --- |
| Додавання нуля | `addProduct("Water", 0)` | `true` |
| Збережений нуль | `getProductCalories("Water")` | `0` |
| Відсутній ключ | `getProductCalories("Bread")` | `Product not found` |
| Назва з пробілами | `addProduct("  Apple  ", 52)`, потім `getProductCalories("  Apple ")` | `true`, `52` |
| Порожня назва | `addProduct("   ", 100)` | `false` |
| Від'ємна калорійність | `addProduct("Banana", -5)` | `false` |
| Нескінченне число або `NaN` | `addProduct("Banana", Infinity)`, `addProduct("Banana", NaN)` | `false` |
| Калорійність рядком | `addProduct("Banana", "89")` | `false` |
| Видалення | `removeProduct(" Apple ")` | `true` |
| Пошук після видалення | `getProductCalories("Apple")` | `Product not found` |
| Повторне видалення | `removeProduct("Apple")` | `false` |

### UniqueUsernames

| Сценарій | Виклик | Результат |
| --- | --- | --- |
| Нові імена | `addUser("john_doe")`, `addUser("jane_doe")` | `true` |
| Дублікат | `addUser("john_doe")` | `false` |
| Дублікат із пробілами | `addUser("  john_doe  ")` | `false` |
| Порожнє ім'я | `addUser("   ")` | `false` |
| Пошук наявного імені | `exists(" jane_doe ")` | `true` |
| Пошук відсутнього імені | `exists("unknown")` | `false` |
| Кількість після двох імен і дублікатів | `count()` | `2` |
