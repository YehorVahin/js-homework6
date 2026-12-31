console.log('Домашнє завдання 18');

// Прибирає крайові пробіли; для не-рядка повертає порожній рядок,
// який усі методи вважають некоректною назвою.
function normalizeName(value) {
  return typeof value === 'string' ? value.trim() : '';
}

class CalorieCalculator {
  #products = new Map();

  /*
   * addProduct(productName, calories):
   * непорожню назву обрізати по краях, калорії – скінченне число >= 0.
   * true після збереження, false для некоректного вводу.
   */
  addProduct(productName, calories) {
    const name = normalizeName(productName);

    // Number.isFinite відхиляє NaN, Infinity та числа, передані рядком
    if (name === '' || !Number.isFinite(calories) || calories < 0) {
      return false;
    }

    this.#products.set(name, calories);
    return true;
  }

  /*
   * Повернути калорійність збереженого продукту, зокрема 0.
   * Для відсутнього ключа повернути 'Product not found'.
   */
  getProductCalories(productName) {
    const name = normalizeName(productName);

    // Перевіряємо саме наявність ключа, бо 0 – коректне значення
    if (!this.#products.has(name)) {
      return 'Product not found';
    }

    return this.#products.get(name);
  }

  removeProduct(productName) {
    return this.#products.delete(normalizeName(productName));
  }
}

class UniqueUsernames {
  #usernames = new Set();

  /*
   * Ім'я обрізати по краях; порожнє ім'я відхилити.
   * Повернути true лише для нового імені.
   */
  addUser(username) {
    const name = normalizeName(username);

    if (name === '' || this.#usernames.has(name)) {
      return false;
    }

    this.#usernames.add(name);
    return true;
  }

  exists(username) {
    return this.#usernames.has(normalizeName(username));
  }

  count() {
    return this.#usernames.size;
  }
}

// ===== Демонстрація CalorieCalculator =====
console.log('=== CalorieCalculator ===');

const calculator = new CalorieCalculator();

console.log('Додати Water (0 ккал):', calculator.addProduct('Water', 0));
console.log("Додати '  Apple  ' (52 ккал):", calculator.addProduct('  Apple  ', 52));

console.log('Збережений нуль (Water):', calculator.getProductCalories('Water'));
console.log('Відсутній ключ (Bread):', calculator.getProductCalories('Bread'));
console.log("Пошук '  Apple ':", calculator.getProductCalories('  Apple '));

console.log('Порожня назва:', calculator.addProduct('   ', 100));
console.log("Від'ємна калорійність:", calculator.addProduct('Banana', -5));
console.log('Калорійність NaN:', calculator.addProduct('Banana', NaN));
console.log('Калорійність Infinity:', calculator.addProduct('Banana', Infinity));
console.log("Калорійність рядком '89':", calculator.addProduct('Banana', '89'));

console.log("Видалити ' Apple ':", calculator.removeProduct(' Apple '));
console.log('Пошук Apple після видалення:', calculator.getProductCalories('Apple'));
console.log('Видалити Apple повторно:', calculator.removeProduct('Apple'));

// ===== Демонстрація UniqueUsernames =====
console.log('\n=== UniqueUsernames ===');

const usernames = new UniqueUsernames();

console.log('Додати john_doe:', usernames.addUser('john_doe'));
console.log('Додати jane_doe:', usernames.addUser('jane_doe'));
console.log('Додати john_doe повторно:', usernames.addUser('john_doe'));
console.log("Додати '  john_doe  ':", usernames.addUser('  john_doe  '));
console.log("Порожнє ім'я:", usernames.addUser('   '));

console.log("Чи існує ' jane_doe ':", usernames.exists(' jane_doe '));
console.log('Чи існує unknown:', usernames.exists('unknown'));
console.log('Кількість унікальних імен:', usernames.count());
