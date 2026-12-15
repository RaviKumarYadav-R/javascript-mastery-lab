# Lesson 5 — Arrays and Objects

## Arrays
Arrays are ordered collections. Common operations include map, filter, reduce, find, some, every, sort and for...of.

```js
const prices = [10, 25, 5];
const discounted = prices.map(price => price * 0.9);
const expensive = prices.filter(price => price >= 10);
const total = prices.reduce((sum, price) => sum + price, 0);
```

Know which operations mutate. sort, reverse, push, pop, splice and direct index assignment mutate the array. map, filter and slice create new arrays.

For numeric sorting, supply a comparator:
```js
[10, 2, 30].sort((a, b) => a - b);
```

## Objects
Objects map property keys to values. Use dot notation for known identifiers and bracket notation for dynamic keys.

```js
const field = "email";
const profile = { name: "Mina", [field]: "mina@example.com" };
const { name, email } = profile;
```

Spread syntax makes a shallow copy:
```js
const original = { settings: { theme: "dark" } };
const copy = { ...original };
copy.settings.theme = "light"; // nested object is shared
```

Destructuring and spread improve clarity, but do not imply deep cloning.

## Exercises
1. Given order records, calculate total revenue with reduce.
2. Filter active users and map them to display labels.
3. Sort records by date and then amount; handle equal values.
4. Demonstrate shallow-copy aliasing with a nested object.
5. Write a non-mutating update function for nested user preferences.

## Completion task
Complete the expense-record module in the module README. Test empty arrays, duplicate categories, missing fields, invalid amounts and immutability.
