// Master dataset for JSMethods Playground
// Covers all 10 modules with plain-English explanations, signatures, code examples, interactive runner specs, and categories.

const safeEval = (code, scope = {}) => {
  try {
    const keys = Object.keys(scope);
    const values = Object.values(scope);
    return new Function(...keys, `return (${code});`)(...values);
  } catch (e) {
    throw e;
  }
};

export const TOPICS = [
  {
    id: 'variables-datatypes',
    title: 'Variables & Data Types',
    shortDesc: 'Master var, let, const, hoisting, TDZ, primitives, and reference types.',
    icon: 'Variable',
    color: 'from-amber-500 to-yellow-400',
    intro: 'JavaScript variables store data values. ES6 introduced let and const to solve scope and hoisting issues caused by var. JavaScript has 7 primitive data types and reference types (Objects, Arrays, Functions).'
  },
  {
    id: 'operators',
    title: 'Operators',
    shortDesc: 'Arithmetic, logical, nullish coalescing, optional chaining, spread/rest, and strict equality.',
    icon: 'Calculator',
    color: 'from-blue-500 to-indigo-500',
    intro: 'Operators allow you to manipulate values, evaluate logic, safely access nested properties, and handle default values effortlessly.'
  },
  {
    id: 'strings',
    title: 'String Methods',
    shortDesc: 'Transform, extract, search, replace, and format strings with ease.',
    icon: 'Type',
    color: 'from-emerald-500 to-teal-400',
    intro: 'Strings are immutable sequences of characters. JavaScript provides rich built-in methods to inspect, slice, replace, split, and format text.'
  },
  {
    id: 'numbers-math',
    title: 'Numbers & Math',
    shortDesc: 'Parse numbers, format precision, round values, and perform mathematical operations.',
    icon: 'Hash',
    color: 'from-purple-500 to-violet-500',
    intro: 'JavaScript numbers are 64-bit floating point values. The Math object and Number static methods provide essential arithmetic and parsing tools.'
  },
  {
    id: 'arrays',
    title: 'Array Methods',
    shortDesc: 'Mutating vs Non-Mutating array transformations, iteration, and searching.',
    icon: 'ListFilter',
    color: 'from-amber-400 to-orange-500',
    intro: 'Arrays store ordered lists. We split array methods visually into Mutating (modifies original array) and Non-Mutating (returns a new array).'
  },
  {
    id: 'objects',
    title: 'Objects',
    shortDesc: 'Object keys/values, assign, freeze, groupBy, destructuring, and spread operator.',
    icon: 'Box',
    color: 'from-cyan-500 to-blue-600',
    intro: 'Objects store key-value collections. Master static methods like Object.keys, Object.entries, Object.freeze, and modern features like Object.groupBy.'
  },
  {
    id: 'functions',
    title: 'Functions',
    shortDesc: 'Declarations, arrow syntax, closures, callbacks, higher-order functions, and IIFE.',
    icon: 'Code2',
    color: 'from-rose-500 to-pink-500',
    intro: 'Functions are first-class citizens in JavaScript. Learn function expressions, arrow syntax, rest parameters, closures, and lexical this.'
  },
  {
    id: 'dom',
    title: 'DOM Manipulation',
    shortDesc: 'Selecting, modifying, creating elements, event handling, and DOM traversal.',
    icon: 'Layout',
    color: 'from-green-500 to-emerald-600',
    intro: 'The Document Object Model (DOM) connects JavaScript to HTML element nodes. Use our live interactive split-screen DOM sandbox to watch your changes render real-time.'
  },
  {
    id: 'async',
    title: 'Asynchronous JavaScript',
    shortDesc: 'Promises, async/await, fetch, timers, and an interactive Event Loop visualizer.',
    icon: 'Clock',
    color: 'from-indigo-400 to-purple-600',
    intro: 'Asynchronous JS lets code execute without blocking the main thread. Explore Promises, async/await, fetch requests, and visualize how the Event Loop handles tasks.'
  },
  {
    id: 'json-map-set',
    title: 'JSON, Map & Set',
    shortDesc: 'Data serialization with JSON, key-value Map collections, and unique Set collections.',
    icon: 'Database',
    color: 'from-fuchsia-500 to-pink-600',
    intro: 'Learn how to serialize data using JSON, handle key-value pairs of any data type using Map, and enforce duplicate-free lists using Set.'
  }
];

export const TOPIC_CARDS_DATA = {
  'variables-datatypes': [
    {
      id: 'var-let-const',
      name: 'var vs let vs const',
      signature: 'var x = 1; let y = 2; const z = 3;',
      explanation: 'var is function-scoped and hoisted; let and const are block-scoped. const prevents re-assignment.',
      example: `var count = 10;
let score = 20;
const MAX_SCORE = 100;

score = 25; // Allowed
// MAX_SCORE = 200; // TypeError: Assignment to constant variable.
console.log({ count, score, MAX_SCORE });`,
      inputConfigs: [
        { key: 'scoreIncrement', label: 'Score Increment', type: 'number', defaultValue: '5' }
      ],
      run: (inputs) => {
        let score = 20 + Number(inputs.scoreIncrement || 5);
        const MAX_SCORE = 100;
        var count = 10;
        return {
          result: JSON.stringify({ count, score, MAX_SCORE }),
          explanation: `score updated to ${score}. const MAX_SCORE remains locked at 100.`
        };
      }
    },
    {
      id: 'hoisting-tdz',
      name: 'Hoisting & TDZ',
      signature: 'console.log(a); var a = 5;',
      explanation: 'var declarations are hoisted with undefined; let/const remain in the Temporal Dead Zone (TDZ) until executed.',
      example: `console.log(hoistedVar); // undefined
var hoistedVar = "I am hoisted!";

try {
  console.log(tdzLet); // ReferenceError
} catch (e) {
  console.log("Caught error:", e.message);
}
let tdzLet = "I am safe now!";`,
      inputConfigs: [
        { key: 'accessMode', label: 'Access Mode', type: 'select', options: ['var (hoisted)', 'let (TDZ error)'], defaultValue: 'var (hoisted)' }
      ],
      run: (inputs) => {
        if (inputs.accessMode === 'var (hoisted)') {
          return { result: 'undefined', explanation: 'var is hoisted to top of scope and initialized with undefined.' };
        } else {
          return { result: 'ReferenceError: Cannot access variable before initialization', explanation: 'let/const stay in TDZ from scope entry to declaration line.' };
        }
      }
    },
    {
      id: 'typeof-operator',
      name: 'typeof & Primitives',
      signature: 'typeof operand',
      explanation: 'Returns a string indicating the primitive data type (string, number, boolean, symbol, bigint, undefined) or object/function.',
      example: `console.log(typeof 42); // "number"
console.log(typeof "JS"); // "string"
console.log(typeof true); // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object" (historical JS bug!)
console.log(typeof Symbol("id")); // "symbol"
console.log(typeof 9007199254740991n); // "bigint"`,
      inputConfigs: [
        { key: 'valueToTest', label: 'Value to test', type: 'text', defaultValue: '"Hello World"' }
      ],
      run: (inputs) => {
        try {
          const val = safeEval(inputs.valueToTest);
          return { result: typeof val, explanation: `Value ${inputs.valueToTest} evaluates to type "${typeof val}".` };
        } catch (e) {
          return { result: typeof inputs.valueToTest, explanation: `Treated as raw string "${inputs.valueToTest}".` };
        }
      }
    },
    {
      id: 'coercion-truthy-falsy',
      name: 'Type Coercion & Truthy/Falsy',
      signature: 'Boolean(value) / Number(value) / String(value)',
      explanation: 'Implicit & explicit conversion. Falsy values are false, 0, "", null, undefined, NaN, and 0n. All other values are truthy.',
      example: `console.log(Boolean("")); // false
console.log(Boolean("JavaScript")); // true
console.log(Boolean(0)); // false
console.log(Boolean([])); // true! (Empty arrays are truthy)
console.log("5" + 3); // "53" (string concatenation)
console.log("5" - 3); // 2 (numeric subtraction)`,
      inputConfigs: [
        { key: 'testVal', label: 'Expression to test', type: 'text', defaultValue: '[]' }
      ],
      run: (inputs) => {
        try {
          const evaluated = safeEval(inputs.testVal);
          const isTruthy = Boolean(evaluated);
          return {
            result: `Boolean(${inputs.testVal}) => ${isTruthy}`,
            explanation: `${inputs.testVal} is ${isTruthy ? 'TRUTHY' : 'FALSY'}.`
          };
        } catch (e) {
          return { result: 'Error evaluating expression', explanation: e.message };
        }
      }
    },
    {
      id: 'primitive-vs-reference',
      name: 'Primitive vs Reference Types',
      signature: 'let copy = original;',
      explanation: 'Primitives are stored by value (independent copies); objects/arrays are stored by reference (shared memory pointers).',
      example: `// Primitive (Copied by value)
let a = 10;
let b = a;
b = 99;
console.log(a); // 10 (unchanged)

// Reference (Copied by memory reference)
let obj1 = { name: "Alice" };
let obj2 = obj1;
obj2.name = "Bob";
console.log(obj1.name); // "Bob" (mutated!)`,
      inputConfigs: [
        { key: 'newName', label: 'New Name for Copy', type: 'text', defaultValue: 'Developer' }
      ],
      run: (inputs) => {
        let originalObj = { name: 'Alice', role: 'Learner' };
        let copyObj = originalObj;
        copyObj.name = inputs.newName || 'Developer';
        return {
          result: `originalObj = ${JSON.stringify(originalObj)}`,
          explanation: `Mutating copyObj also changed originalObj because both variables point to the same memory reference.`
        };
      }
    }
  ],

  'operators': [
    {
      id: 'arithmetic-assignment',
      name: 'Arithmetic & Assignment',
      signature: 'a + b, a ** b, x += y',
      explanation: 'Performs calculations (+, -, *, /, %, **) and assigns values with shorthand operators (+=, -=, *=, /=).',
      example: `let x = 10;
x += 5; // 15
let power = 2 ** 3; // 8 (Exponentiation)
let remainder = 17 % 5; // 2 (Modulo)
console.log({ x, power, remainder });`,
      inputConfigs: [
        { key: 'base', label: 'Base Number', type: 'number', defaultValue: '2' },
        { key: 'exponent', label: 'Exponent', type: 'number', defaultValue: '4' }
      ],
      run: (inputs) => {
        const base = Number(inputs.base || 2);
        const exp = Number(inputs.exponent || 4);
        const result = Math.pow(base, exp);
        return { result: `${base} ** ${exp} = ${result}`, explanation: `Calculated ${base} raised to power of ${exp}.` };
      }
    },
    {
      id: 'strict-vs-loose',
      name: 'Strict (===) vs Loose (==) Equality',
      signature: 'a === b vs a == b',
      explanation: '=== checks both value and type without coercion; == coerces types before checking.',
      example: `console.log(5 == "5");  // true (type coercion)
console.log(5 === "5"); // false (strict type match)
console.log(null == undefined);  // true
console.log(null === undefined); // false`,
      inputConfigs: [
        { key: 'valA', label: 'Value A', type: 'text', defaultValue: '5' },
        { key: 'valB', label: 'Value B', type: 'text', defaultValue: '"5"' }
      ],
      run: (inputs) => {
        try {
          const a = safeEval(inputs.valA);
          const b = safeEval(inputs.valB);
          const loose = a == b;
          const strict = a === b;
          return {
            result: `a == b (${loose}), a === b (${strict})`,
            explanation: `Loose == yields ${loose}. Strict === yields ${strict} because types are ${typeof a} vs ${typeof b}.`
          };
        } catch (e) {
          return { result: 'Error', explanation: e.message };
        }
      }
    },
    {
      id: 'nullish-coalescing',
      name: 'Nullish Coalescing (??)',
      signature: 'leftExpr ?? rightExpr',
      explanation: 'Returns the right-hand value ONLY if the left-hand value is null or undefined (unlike || which triggers on 0 or "").',
      example: `const count = 0;
const qty1 = count || 10; // 10 (because 0 is falsy!)
const qty2 = count ?? 10; // 0  (because 0 is NOT nullish!)

const name = null ?? "Default Name"; // "Default Name"
console.log({ qty1, qty2, name });`,
      inputConfigs: [
        { key: 'inputValue', label: 'Left Value', type: 'text', defaultValue: '0' }
      ],
      run: (inputs) => {
        try {
          const val = safeEval(inputs.inputValue);
          const OR_result = val || 'DEFAULT';
          const NC_result = val ?? 'DEFAULT';
          return {
            result: `val || 'DEFAULT' -> ${JSON.stringify(OR_result)} | val ?? 'DEFAULT' -> ${JSON.stringify(NC_result)}`,
            explanation: `?? keeps ${JSON.stringify(val)} because it is neither null nor undefined.`
          };
        } catch (e) {
          return { result: 'Error', explanation: e.message };
        }
      }
    },
    {
      id: 'optional-chaining',
      name: 'Optional Chaining (?.)',
      signature: 'obj?.prop?.method?.()',
      explanation: 'Safely accesses deeply nested properties without throwing error if an intermediate property is nullish.',
      example: `const user = { profile: { name: "Sarah" } };
console.log(user?.profile?.name); // "Sarah"
console.log(user?.address?.city); // undefined (No TypeError!)
console.log(user?.getAge?.());    // undefined`,
      inputConfigs: [
        { key: 'path', label: 'Path to access', type: 'select', options: ['user?.profile?.name', 'user?.address?.city', 'user?.settings?.theme'], defaultValue: 'user?.profile?.name' }
      ],
      run: (inputs) => {
        const user = { profile: { name: 'Sarah', role: 'Admin' } };
        try {
          const res = safeEval(inputs.path, { user });
          return { result: JSON.stringify(res), explanation: `Safely evaluated ${inputs.path} without crashing.` };
        } catch (e) {
          return { result: 'TypeError', explanation: e.message };
        }
      }
    },
    {
      id: 'ternary-operator',
      name: 'Ternary Operator (condition ? a : b)',
      signature: 'condition ? exprIfTrue : exprIfFalse',
      explanation: 'Shorthand for an if-else statement that evaluates a condition and returns one of two expressions.',
      example: `let age = 20;
let status = age >= 18 ? "Adult" : "Minor";
console.log(status); // "Adult"`,
      inputConfigs: [
        { key: 'age', label: 'User Age', type: 'number', defaultValue: '17' }
      ],
      run: (inputs) => {
        const age = Number(inputs.age || 17);
        const result = age >= 18 ? 'Access Granted (Adult)' : 'Access Restricted (Minor)';
        return { result, explanation: `Evaluated age >= 18 for age=${age}.` };
      }
    },
    {
      id: 'spread-rest',
      name: 'Spread & Rest Operators (...)',
      signature: '[...arr], {...obj}, function(...args)',
      explanation: 'Spread unpacks elements into array/object literals. Rest collects remaining parameters into an array.',
      example: `// Spread: unpack elements
const nums = [1, 2, 3];
const expanded = [...nums, 4, 5]; // [1, 2, 3, 4, 5]

// Rest: collect arguments
function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}
console.log(sum(10, 20, 30)); // 60`,
      inputConfigs: [
        { key: 'newItem', label: 'Item to add with spread', type: 'text', defaultValue: '"React"' }
      ],
      run: (inputs) => {
        const original = ['HTML', 'CSS', 'JavaScript'];
        const expanded = [...original, inputs.newItem || 'React'];
        return { result: JSON.stringify(expanded), explanation: `Spread created a new array with ${inputs.newItem} appended.` };
      }
    }
  ],

  'strings': [
    {
      id: 'str-length-charat-at',
      name: 'length, charAt & at()',
      signature: 'str.length | str.charAt(index) | str.at(index)',
      explanation: 'length returns character count. charAt(i) returns character at index. at(i) allows negative indexing from end.',
      example: `const str = "JavaScript";
console.log(str.length);    // 10
console.log(str.charAt(0)); // "J"
console.log(str.at(-1));    // "t" (Negative index counts from end)`,
      inputConfigs: [
        { key: 'text', label: 'Target Text', type: 'text', defaultValue: 'JSMethods' },
        { key: 'index', label: 'Index (can be negative)', type: 'number', defaultValue: '-1' }
      ],
      run: (inputs) => {
        const text = inputs.text || 'JSMethods';
        const idx = Number(inputs.index ?? -1);
        const char = text.at(idx);
        return { result: `"${char}" (length: ${text.length})`, explanation: `text.at(${idx}) returned character "${char}".` };
      }
    },
    {
      id: 'str-casing-trim',
      name: 'toUpperCase, toLowerCase & trim',
      signature: 'str.toUpperCase() | str.toLowerCase() | str.trim()',
      explanation: 'Changes letter casing or strips leading and trailing whitespace characters.',
      example: `const message = "   Hello JS Developers!   ";
console.log(message.trim());        // "Hello JS Developers!"
console.log(message.toUpperCase()); // "   HELLO JS DEVELOPERS!   "
console.log(message.toLowerCase()); // "   hello js developers!   "`,
      inputConfigs: [
        { key: 'inputStr', label: 'Text Input', type: 'text', defaultValue: '   Welcome to JS   ' }
      ],
      run: (inputs) => {
        const val = inputs.inputStr || '';
        return {
          result: JSON.stringify({
            trimmed: val.trim(),
            upper: val.trim().toUpperCase(),
            lower: val.trim().toLowerCase()
          }),
          explanation: 'Applied trim(), toUpperCase(), and toLowerCase().'
        };
      }
    },
    {
      id: 'str-slice-substring',
      name: 'slice & substring',
      signature: 'str.slice(start, end) | str.substring(start, end)',
      explanation: 'Extracts a section of a string. slice supports negative indices; substring swaps start/end if start > end.',
      example: `const str = "Frontend Development";
console.log(str.slice(0, 8));  // "Frontend"
console.log(str.slice(-11));   // "Development"
console.log(str.substring(0, 8)); // "Frontend"`,
      inputConfigs: [
        { key: 'text', label: 'Text', type: 'text', defaultValue: 'JavaScript Playground' },
        { key: 'start', label: 'Start Index', type: 'number', defaultValue: '0' },
        { key: 'end', label: 'End Index', type: 'number', defaultValue: '10' }
      ],
      run: (inputs) => {
        const t = inputs.text || 'JavaScript Playground';
        const s = Number(inputs.start || 0);
        const e = Number(inputs.end || 10);
        return { result: `"${t.slice(s, e)}"`, explanation: `Extracted substring from index ${s} to ${e}.` };
      }
    },
    {
      id: 'str-split-join',
      name: 'split & join',
      signature: 'str.split(separator) | arr.join(separator)',
      explanation: 'split breaks a string into an array of substrings by separator; join combines array items into a string.',
      example: `const str = "apple,banana,cherry";
const arr = str.split(",");
console.log(arr); // ["apple", "banana", "cherry"]
console.log(arr.join(" - ")); // "apple - banana - cherry"`,
      inputConfigs: [
        { key: 'csv', label: 'CSV String', type: 'text', defaultValue: 'React,Vue,Angular,Svelte' },
        { key: 'delimiter', label: 'Delimiter', type: 'text', defaultValue: ',' }
      ],
      run: (inputs) => {
        const csv = inputs.csv || 'React,Vue,Angular';
        const delim = inputs.delimiter || ',';
        const arr = csv.split(delim);
        return { result: JSON.stringify(arr), explanation: `Split into array with ${arr.length} elements.` };
      }
    },
    {
      id: 'str-replace-replaceall',
      name: 'replace & replaceAll',
      signature: 'str.replace(target, replacement) | str.replaceAll(target, replacement)',
      explanation: 'replace substitutes first match (or all matches with /g regex); replaceAll substitutes every occurrence.',
      example: `const text = "cat and cat";
console.log(text.replace("cat", "dog"));    // "dog and cat"
console.log(text.replaceAll("cat", "dog")); // "dog and dog"`,
      inputConfigs: [
        { key: 'source', label: 'Source Text', type: 'text', defaultValue: 'I love JS. JS is awesome!' },
        { key: 'target', label: 'Target to Replace', type: 'text', defaultValue: 'JS' },
        { key: 'replacement', label: 'Replacement', type: 'text', defaultValue: 'JavaScript' }
      ],
      run: (inputs) => {
        const src = inputs.source || '';
        const tgt = inputs.target || '';
        const rep = inputs.replacement || '';
        return { result: `"${src.replaceAll(tgt, rep)}"`, explanation: `Replaced all occurrences of "${tgt}" with "${rep}".` };
      }
    },
    {
      id: 'str-search-includes',
      name: 'includes, startsWith & endsWith',
      signature: 'str.includes(search) | str.startsWith(search) | str.endsWith(search)',
      explanation: 'Checks whether a string contains, begins with, or finishes with specified substring, returning boolean.',
      example: `const filename = "app-component.test.js";
console.log(filename.includes("component")); // true
console.log(filename.startsWith("app"));       // true
console.log(filename.endsWith(".js"));         // true`,
      inputConfigs: [
        { key: 'str', label: 'String', type: 'text', defaultValue: 'developer@example.com' },
        { key: 'query', label: 'Search Query', type: 'text', defaultValue: '@example.com' }
      ],
      run: (inputs) => {
        const s = inputs.str || '';
        const q = inputs.query || '';
        return {
          result: JSON.stringify({
            includes: s.includes(q),
            startsWith: s.startsWith(q),
            endsWith: s.endsWith(q)
          }),
          explanation: `Evaluated search methods for "${q}".`
        };
      }
    },
    {
      id: 'str-pad-repeat',
      name: 'padStart, padEnd & repeat',
      signature: 'str.padStart(targetLength, padString) | str.repeat(count)',
      explanation: 'padStart/padEnd pads current string with target string until length is reached. repeat returns duplicated string.',
      example: `console.log("5".padStart(4, "0")); // "0005"
console.log("42".padEnd(5, "*"));   // "42***"
console.log("JS ".repeat(3));        // "JS JS JS "`,
      inputConfigs: [
        { key: 'val', label: 'Value', type: 'text', defaultValue: '7' },
        { key: 'padLen', label: 'Target Length', type: 'number', defaultValue: '4' },
        { key: 'padChar', label: 'Pad Character', type: 'text', defaultValue: '0' }
      ],
      run: (inputs) => {
        const v = inputs.val || '7';
        const len = Number(inputs.padLen || 4);
        const char = inputs.padChar || '0';
        return { result: `"${v.padStart(len, char)}"`, explanation: `Padded string to length ${len} with '${char}'.` };
      }
    }
  ],

  'numbers-math': [
    {
      id: 'num-parsing',
      name: 'parseInt, parseFloat & Number.isInteger',
      signature: 'parseInt(string, radix) | parseFloat(string) | Number.isInteger(val)',
      explanation: 'Parses string arguments to integers or floating point numbers. Number.isInteger tests if value is a whole integer.',
      example: `console.log(parseInt("42.99px"));    // 42
console.log(parseFloat("3.14159em")); // 3.14159
console.log(Number.isInteger(10));     // true
console.log(Number.isInteger(10.5));   // false`,
      inputConfigs: [
        { key: 'strInput', label: 'String Input', type: 'text', defaultValue: '12.85px' }
      ],
      run: (inputs) => {
        const raw = inputs.strInput || '12.85px';
        const parsedInt = parseInt(raw, 10);
        const parsedFloat = parseFloat(raw);
        return {
          result: JSON.stringify({ parseInt: parsedInt, parseFloat: parsedFloat, isInteger: Number.isInteger(parsedFloat) }),
          explanation: `Parsed "${raw}" into int ${parsedInt} and float ${parsedFloat}.`
        };
      }
    },
    {
      id: 'num-formatting',
      name: 'toFixed & toPrecision',
      signature: 'num.toFixed(digits) | num.toPrecision(precision)',
      explanation: 'toFixed formats number using fixed-point notation. toPrecision formats to specified total digits length.',
      example: `const price = 19.9985;
console.log(price.toFixed(2));     // "20.00" (returns string)
console.log(price.toPrecision(3)); // "20.0"`,
      inputConfigs: [
        { key: 'num', label: 'Number', type: 'number', defaultValue: '123.45678' },
        { key: 'decimals', label: 'Decimals (toFixed)', type: 'number', defaultValue: '2' }
      ],
      run: (inputs) => {
        const n = Number(inputs.num || 123.45678);
        const d = Number(inputs.decimals || 2);
        return { result: `"${n.toFixed(d)}"`, explanation: `Formatted ${n} to ${d} decimal places.` };
      }
    },
    {
      id: 'math-rounding',
      name: 'Math.round, floor, ceil & trunc',
      signature: 'Math.round(x) | Math.floor(x) | Math.ceil(x) | Math.trunc(x)',
      explanation: 'round rounds to nearest int; floor rounds down; ceil rounds up; trunc removes fractional decimal digits.',
      example: `const val = 4.7;
console.log(Math.round(val)); // 5
console.log(Math.floor(val)); // 4
console.log(Math.ceil(val));  // 5
console.log(Math.trunc(-4.7)); // -4`,
      inputConfigs: [
        { key: 'val', label: 'Float Number', type: 'number', defaultValue: '7.89' }
      ],
      run: (inputs) => {
        const v = Number(inputs.val || 7.89);
        return {
          result: JSON.stringify({
            round: Math.round(v),
            floor: Math.floor(v),
            ceil: Math.ceil(v),
            trunc: Math.trunc(v)
          }),
          explanation: `Demonstrated rounding methods for ${v}.`
        };
      }
    },
    {
      id: 'math-pow-sqrt-abs',
      name: 'Math.pow, sqrt, abs, max & min',
      signature: 'Math.pow(b, e) | Math.sqrt(x) | Math.abs(x) | Math.max(...nums)',
      explanation: 'Common mathematical operations for exponentiation, square root, absolute value, and finding extrema.',
      example: `console.log(Math.sqrt(64));     // 8
console.log(Math.abs(-15));      // 15
console.log(Math.max(5, 12, 3));  // 12
console.log(Math.min(5, 12, 3));  // 3`,
      inputConfigs: [
        { key: 'nums', label: 'Comma-separated Numbers', type: 'text', defaultValue: '12, 45, 3, 99, 24' }
      ],
      run: (inputs) => {
        const arr = (inputs.nums || '12,45,3,99,24').split(',').map(n => Number(n.trim())).filter(n => !isNaN(n));
        return {
          result: JSON.stringify({ max: Math.max(...arr), min: Math.min(...arr) }),
          explanation: `Found max and min among [${arr.join(', ')}].`
        };
      }
    },
    {
      id: 'math-random-pi',
      name: 'Math.random & Math.PI',
      signature: 'Math.random() | Math.PI',
      explanation: 'Math.random() generates a pseudo-random float between 0 (inclusive) and 1 (exclusive). Math.PI is ~3.14159.',
      example: `// Random integer between 1 and 100
const randomNum = Math.floor(Math.random() * 100) + 1;
console.log(randomNum);

// Circle area
const radius = 5;
const area = Math.PI * Math.pow(radius, 2);
console.log(area.toFixed(2)); // "78.54"`,
      inputConfigs: [
        { key: 'min', label: 'Min Range', type: 'number', defaultValue: '1' },
        { key: 'max', label: 'Max Range', type: 'number', defaultValue: '100' }
      ],
      run: (inputs) => {
        const min = Number(inputs.min || 1);
        const max = Number(inputs.max || 100);
        const rand = Math.floor(Math.random() * (max - min + 1)) + min;
        return { result: `Random Integer: ${rand}`, explanation: `Generated random integer between ${min} and ${max}.` };
      }
    }
  ],

  'arrays': [
    // MUTATING METHODS
    {
      id: 'arr-push-pop',
      category: 'Mutating Methods',
      name: 'push & pop',
      signature: 'arr.push(item1, ...) | arr.pop()',
      explanation: 'push adds item(s) to the END of array and returns new length; pop removes and returns the LAST element.',
      example: `const stack = ["HTML", "CSS"];
stack.push("JS");
console.log(stack); // ["HTML", "CSS", "JS"]

const popped = stack.pop();
console.log(popped); // "JS"
console.log(stack);  // ["HTML", "CSS"]`,
      inputConfigs: [
        { key: 'item', label: 'Item to push', type: 'text', defaultValue: '"TypeScript"' }
      ],
      run: (inputs) => {
        const arr = ['HTML', 'CSS', 'JavaScript'];
        const val = inputs.item || 'TypeScript';
        arr.push(val);
        return { result: JSON.stringify(arr), explanation: `Pushed "${val}" to end of original array (mutated!).` };
      }
    },
    {
      id: 'arr-shift-unshift',
      category: 'Mutating Methods',
      name: 'shift & unshift',
      signature: 'arr.unshift(item1, ...) | arr.shift()',
      explanation: 'unshift adds item(s) to the FRONT of array; shift removes and returns the FIRST element.',
      example: `const queue = ["Task 2", "Task 3"];
queue.unshift("Task 1");
console.log(queue); // ["Task 1", "Task 2", "Task 3"]

const first = queue.shift();
console.log(first); // "Task 1"`,
      inputConfigs: [
        { key: 'firstItem', label: 'Item to unshift', type: 'text', defaultValue: '"Task 0"' }
      ],
      run: (inputs) => {
        const queue = ['Task 1', 'Task 2'];
        queue.unshift(inputs.firstItem || 'Task 0');
        return { result: JSON.stringify(queue), explanation: `Added item to front of array.` };
      }
    },
    {
      id: 'arr-splice',
      category: 'Mutating Methods',
      name: 'splice',
      signature: 'arr.splice(start, deleteCount, item1, ...)',
      explanation: 'Mutates array by deleting, replacing, or inserting elements at any target index.',
      example: `const fruits = ["Apple", "Banana", "Orange", "Grape"];
// Remove 2 elements starting at index 1, insert "Mango"
const removed = fruits.splice(1, 2, "Mango");
console.log(fruits);  // ["Apple", "Mango", "Grape"]
console.log(removed); // ["Banana", "Orange"]`,
      inputConfigs: [
        { key: 'start', label: 'Start Index', type: 'number', defaultValue: '1' },
        { key: 'deleteCount', label: 'Delete Count', type: 'number', defaultValue: '1' }
      ],
      run: (inputs) => {
        const arr = ['Red', 'Green', 'Blue', 'Yellow'];
        const s = Number(inputs.start || 1);
        const d = Number(inputs.deleteCount || 1);
        const removed = arr.splice(s, d, 'PURPLE');
        return { result: `Mutated Array: ${JSON.stringify(arr)} | Removed: ${JSON.stringify(removed)}`, explanation: `Splice mutated original array in-place.` };
      }
    },
    {
      id: 'arr-sort-reverse',
      category: 'Mutating Methods',
      name: 'sort & reverse',
      signature: 'arr.sort(compareFn) | arr.reverse()',
      explanation: 'sort sorts elements in place (alphabetically by default, or by compare function); reverse flips array order in place.',
      example: `const numbers = [40, 100, 1, 5, 25];
numbers.sort((a, b) => a - b); // Ascending numerical sort
console.log(numbers); // [1, 5, 10, 25, 40, 100]

numbers.reverse();
console.log(numbers); // [100, 40, 25, 10, 5, 1]`,
      inputConfigs: [
        { key: 'order', label: 'Sort direction', type: 'select', options: ['Ascending (a - b)', 'Descending (b - a)'], defaultValue: 'Ascending (a - b)' }
      ],
      run: (inputs) => {
        const nums = [40, 100, 1, 5, 25, 10];
        if (inputs.order === 'Ascending (a - b)') {
          nums.sort((a, b) => a - b);
        } else {
          nums.sort((a, b) => b - a);
        }
        return { result: JSON.stringify(nums), explanation: `Sorted numbers array in place.` };
      }
    },
    {
      id: 'arr-fill',
      category: 'Mutating Methods',
      name: 'fill',
      signature: 'arr.fill(value, start, end)',
      explanation: 'Fills all elements of array from start index to end index with a static value in place.',
      example: `const arr = [1, 2, 3, 4, 5];
arr.fill(0, 2, 4);
console.log(arr); // [1, 2, 0, 0, 5]`,
      inputConfigs: [
        { key: 'fillVal', label: 'Fill Value', type: 'text', defaultValue: '"X"' }
      ],
      run: (inputs) => {
        const arr = [1, 2, 3, 4, 5];
        arr.fill(inputs.fillVal || 'X', 1, 4);
        return { result: JSON.stringify(arr), explanation: `Filled array indices 1 to 3 with "${inputs.fillVal}".` };
      }
    },

    // NON-MUTATING METHODS
    {
      id: 'arr-map',
      category: 'Non-Mutating Methods',
      name: 'map',
      signature: 'arr.map((item, index) => newItem)',
      explanation: 'Creates a brand NEW array populated with the results of calling a provided function on every element.',
      example: `const numbers = [1, 2, 3, 4];
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8]
console.log(numbers); // [1, 2, 3, 4] (Original untouched)`,
      inputConfigs: [
        { key: 'multiplier', label: 'Multiply by', type: 'number', defaultValue: '3' }
      ],
      run: (inputs) => {
        const orig = [10, 20, 30, 40];
        const mult = Number(inputs.multiplier || 3);
        const mapped = orig.map(n => n * mult);
        return { result: `New Array: ${JSON.stringify(mapped)} | Original: ${JSON.stringify(orig)}`, explanation: `map returned a new transformed array without altering the original.` };
      }
    },
    {
      id: 'arr-filter',
      category: 'Non-Mutating Methods',
      name: 'filter',
      signature: 'arr.filter((item) => condition)',
      explanation: 'Creates a NEW array containing all elements that pass the test condition function.',
      example: `const ages = [12, 18, 25, 8, 30];
const adults = ages.filter(age => age >= 18);
console.log(adults); // [18, 25, 30]`,
      inputConfigs: [
        { key: 'minAge', label: 'Filter Threshold (>=)', type: 'number', defaultValue: '20' }
      ],
      run: (inputs) => {
        const ages = [12, 18, 22, 15, 29, 40, 16];
        const min = Number(inputs.minAge || 20);
        const filtered = ages.filter(a => a >= min);
        return { result: JSON.stringify(filtered), explanation: `Filtered elements >= ${min}.` };
      }
    },
    {
      id: 'arr-reduce',
      category: 'Non-Mutating Methods',
      name: 'reduce & reduceRight',
      signature: 'arr.reduce((accumulator, item) => newAcc, initialVal)',
      explanation: 'Executes a reducer function on each element, accumulating results into a single value (number, object, string).',
      example: `const cart = [{ price: 10 }, { price: 20 }, { price: 15 }];
const total = cart.reduce((sum, item) => sum + item.price, 0);
console.log(total); // 45`,
      inputConfigs: [
        { key: 'initial', label: 'Initial Sum Value', type: 'number', defaultValue: '10' }
      ],
      run: (inputs) => {
        const nums = [5, 10, 15, 20];
        const init = Number(inputs.initial || 0);
        const total = nums.reduce((acc, curr) => acc + curr, init);
        return { result: `Accumulated Total: ${total}`, explanation: `Reduced array [5, 10, 15, 20] starting at ${init}.` };
      }
    },
    {
      id: 'arr-find-findindex',
      category: 'Non-Mutating Methods',
      name: 'find, findIndex, findLast & findLastIndex',
      signature: 'arr.find(pred) | arr.findIndex(pred)',
      explanation: 'find returns the FIRST element matching condition. findIndex returns its index. findLast searches backwards from end.',
      example: `const users = [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }];
const found = users.find(u => u.id === 2);
console.log(found); // { id: 2, name: "Bob" }
console.log(users.findIndex(u => u.name === "Alice")); // 0`,
      inputConfigs: [
        { key: 'searchId', label: 'Search User ID', type: 'number', defaultValue: '2' }
      ],
      run: (inputs) => {
        const users = [
          { id: 1, name: 'Alice', role: 'Dev' },
          { id: 2, name: 'Bob', role: 'Designer' },
          { id: 3, name: 'Charlie', role: 'PM' }
        ];
        const targetId = Number(inputs.searchId || 2);
        const user = users.find(u => u.id === targetId);
        const idx = users.findIndex(u => u.id === targetId);
        return { result: `Found: ${JSON.stringify(user)} at index ${idx}`, explanation: `Searched array with find().` };
      }
    },
    {
      id: 'arr-includes-some-every',
      category: 'Non-Mutating Methods',
      name: 'includes, some & every',
      signature: 'arr.includes(val) | arr.some(pred) | arr.every(pred)',
      explanation: 'includes checks if value exists. some returns true if AT LEAST ONE element matches. every returns true if ALL match.',
      example: `const scores = [80, 95, 88, 92];
console.log(scores.includes(95));          // true
console.log(scores.some(s => s > 90));       // true
console.log(scores.every(s => s >= 80));     // true`,
      inputConfigs: [
        { key: 'minScore', label: 'Condition threshold for every()', type: 'number', defaultValue: '75' }
      ],
      run: (inputs) => {
        const scores = [80, 95, 88, 92];
        const min = Number(inputs.minScore || 75);
        const allPass = scores.every(s => s >= min);
        return { result: `scores.every(s >= ${min}) => ${allPass}`, explanation: `Checked if all scores in [80, 95, 88, 92] pass >= ${min}.` };
      }
    },
    {
      id: 'arr-modern-es2023',
      category: 'Non-Mutating Methods',
      name: 'Modern Non-Mutating (toSorted, toReversed, with)',
      signature: 'arr.toSorted() | arr.toReversed() | arr.with(index, val)',
      explanation: 'ES2023 copy-on-write methods. Returns a sorted/reversed copy or a copy with one index substituted without mutating original.',
      example: `const original = ["C", "A", "B"];
const sortedCopy = original.toSorted();
console.log(sortedCopy); // ["A", "B", "C"]
console.log(original);   // ["C", "A", "B"] (Unchanged!)

const replaced = original.with(1, "Z");
console.log(replaced);   // ["C", "Z", "B"]`,
      inputConfigs: [
        { key: 'replaceIdx', label: 'Index to substitute with .with()', type: 'number', defaultValue: '0' },
        { key: 'newVal', label: 'New Value', type: 'text', defaultValue: '"DELTA"' }
      ],
      run: (inputs) => {
        const orig = ['ALPHA', 'BETA', 'GAMMA'];
        const idx = Number(inputs.replaceIdx || 0);
        const val = inputs.newVal || 'DELTA';
        const updated = orig.with(idx, val);
        return { result: `Original: ${JSON.stringify(orig)} | Updated Copy: ${JSON.stringify(updated)}`, explanation: `.with() created a new array copy safely.` };
      }
    },
    {
      id: 'arr-static-from-isarray',
      category: 'Non-Mutating Methods',
      name: 'Array.from, Array.isArray & Array.of',
      signature: 'Array.from(iterable, mapFn) | Array.isArray(obj) | Array.of(...items)',
      explanation: 'Array.from converts array-likes/iterables to true arrays. Array.isArray accurately tests if an object is an Array.',
      example: `console.log(Array.isArray([1, 2, 3])); // true
console.log(Array.isArray({ a: 1 }));    // false

// Create array from string with map function
const chars = Array.from("HELLO", char => char + "!");
console.log(chars); // ["H!", "E!", "L!", "L!", "O!"]`,
      inputConfigs: [
        { key: 'word', label: 'Word to convert', type: 'text', defaultValue: 'JAVASCRIPT' }
      ],
      run: (inputs) => {
        const word = inputs.word || 'JAVASCRIPT';
        const arr = Array.from(word, c => c.toLowerCase());
        return { result: JSON.stringify(arr), explanation: `Array.from converted string into mapped character array.` };
      }
    }
  ],

  'objects': [
    {
      id: 'obj-keys-values-entries',
      name: 'Object.keys, values & entries',
      signature: 'Object.keys(obj) | Object.values(obj) | Object.entries(obj)',
      explanation: 'Returns arrays of an object\'s own enumerable property names (keys), property values, or [key, value] pairs.',
      example: `const user = { name: "Alex", role: "Developer", level: 5 };
console.log(Object.keys(user));    // ["name", "role", "level"]
console.log(Object.values(user));  // ["Alex", "Developer", 5]
console.log(Object.entries(user)); // [["name", "Alex"], ["role", "Developer"], ...]`,
      inputConfigs: [
        { key: 'outputType', label: 'Output Format', type: 'select', options: ['keys', 'values', 'entries'], defaultValue: 'entries' }
      ],
      run: (inputs) => {
        const obj = { name: 'Alex', role: 'Developer', level: 5 };
        const mode = inputs.outputType || 'entries';
        const res = Object[mode](obj);
        return { result: JSON.stringify(res), explanation: `Extracted Object.${mode}(obj).` };
      }
    },
    {
      id: 'obj-assign-spread',
      name: 'Object.assign & Object Spread',
      signature: 'Object.assign(target, ...sources) | { ...obj1, ...obj2 }',
      explanation: 'Copies all enumerable own properties from source objects to a target object, useful for shallow merging and copying.',
      example: `const defaults = { theme: "dark", notifications: true };
const userSettings = { notifications: false, fontSize: 16 };

const merged = { ...defaults, ...userSettings };
console.log(merged); // { theme: "dark", notifications: false, fontSize: 16 }`,
      inputConfigs: [
        { key: 'theme', label: 'Override Theme', type: 'select', options: ['dark', 'light', 'cyberpunk'], defaultValue: 'cyberpunk' }
      ],
      run: (inputs) => {
        const defaultState = { theme: 'dark', sound: true, volume: 80 };
        const userState = { theme: inputs.theme || 'cyberpunk', volume: 100 };
        const merged = { ...defaultState, ...userState };
        return { result: JSON.stringify(merged), explanation: `Merged user settings with defaults using object spread.` };
      }
    },
    {
      id: 'obj-freeze-hasown',
      name: 'Object.freeze & hasOwnProperty / Object.hasOwn',
      signature: 'Object.freeze(obj) | Object.hasOwn(obj, prop)',
      explanation: 'Object.freeze makes an object completely immutable. Object.hasOwn checks if an object possesses a specific key.',
      example: `const config = Object.freeze({ api: "https://api.com" });
// config.api = "http://hacked.com"; // Silently fails or throws TypeError in strict mode!
console.log(Object.isFrozen(config)); // true

const user = { name: "Eva" };
console.log(Object.hasOwn(user, "name")); // true
console.log(Object.hasOwn(user, "toString")); // false (inherited, not own property)`,
      inputConfigs: [
        { key: 'testKey', label: 'Property Key to Check', type: 'text', defaultValue: '"name"' }
      ],
      run: (inputs) => {
        const user = { name: 'Eva', age: 28 };
        const key = (inputs.testKey || 'name').replace(/"/g, '');
        const exists = Object.hasOwn(user, key);
        return { result: `Object.hasOwn(user, "${key}") => ${exists}`, explanation: `Checked property ownership.` };
      }
    },
    {
      id: 'obj-groupby',
      name: 'Object.groupBy (ES2024)',
      signature: 'Object.groupBy(items, callbackFn)',
      explanation: 'Groups elements from an iterable according to string keys returned by a callback function.',
      example: `const inventory = [
  { name: "Apple", type: "fruit" },
  { name: "Carrot", type: "vegetable" },
  { name: "Banana", type: "fruit" }
];
const grouped = Object.groupBy(inventory, item => item.type);
console.log(grouped);
// { fruit: [Apple, Banana], vegetable: [Carrot] }`,
      inputConfigs: [
        { key: 'groupByKey', label: 'Group By Property', type: 'select', options: ['type', 'inStock'], defaultValue: 'type' }
      ],
      run: (inputs) => {
        const items = [
          { name: 'Laptop', type: 'tech', inStock: true },
          { name: 'Shirt', type: 'apparel', inStock: true },
          { name: 'Phone', type: 'tech', inStock: false }
        ];
        const key = inputs.groupByKey || 'type';
        // Polyfill fallback if Object.groupBy isn't available
        const grouped = Object.groupBy ? Object.groupBy(items, i => String(i[key])) : items.reduce((acc, item) => {
          const groupVal = String(item[key]);
          acc[groupVal] = acc[groupVal] || [];
          acc[groupVal].push(item);
          return acc;
        }, {});
        return { result: JSON.stringify(grouped, null, 2), explanation: `Grouped elements by property "${key}".` };
      }
    },
    {
      id: 'obj-destructuring',
      name: 'Object Destructuring & Aliasing',
      signature: 'const { propA, propB: alias } = obj;',
      explanation: 'Unpacks properties from objects into distinct variables with optional default values and variable renaming.',
      example: `const hero = { alias: "Batman", realName: "Bruce Wayne", city: "Gotham" };
const { alias: superhero, city, power = "Martial Arts" } = hero;
console.log(superhero); // "Batman"
console.log(power);     // "Martial Arts" (default used)`,
      inputConfigs: [
        { key: 'alias', label: 'Hero Name', type: 'text', defaultValue: 'Bruce' }
      ],
      run: (inputs) => {
        const hero = { realName: inputs.alias || 'Bruce', city: 'Gotham', vehicle: 'Batmobile' };
        const { realName: heroName, vehicle } = hero;
        return { result: `heroName = "${heroName}", vehicle = "${vehicle}"`, explanation: `Unpacked properties via destructuring.` };
      }
    }
  ],

  'functions': [
    {
      id: 'fn-declarations-expressions-arrow',
      name: 'Declarations, Expressions & Arrow Functions',
      signature: 'function fn() {} vs const fn = () => {}',
      explanation: 'Function declarations are hoisted. Arrow functions provide concise syntax and inherit "this" from lexical parent scope.',
      example: `// Declaration (Hoisted)
function add(a, b) { return a + b; }

// Arrow Function (Concise, implicit return for single expressions)
const multiply = (a, b) => a * b;

console.log(add(5, 5));      // 10
console.log(multiply(4, 3)); // 12`,
      inputConfigs: [
        { key: 'a', label: 'Param A', type: 'number', defaultValue: '6' },
        { key: 'b', label: 'Param B', type: 'number', defaultValue: '7' }
      ],
      run: (inputs) => {
        const a = Number(inputs.a || 6);
        const b = Number(inputs.b || 7);
        const multiply = (x, y) => x * y;
        return { result: `multiply(${a}, ${b}) => ${multiply(a, b)}`, explanation: `Executed arrow function.` };
      }
    },
    {
      id: 'fn-default-rest-params',
      name: 'Default Parameters & Rest Parameters',
      signature: 'function fn(param = defaultVal, ...restParams)',
      explanation: 'Default params set fallback values if arguments are undefined. Rest params collect all trailing arguments into an array.',
      example: `function greet(name = "Guest", ...hobbies) {
  return \`Hello \${name}, your hobbies: \${hobbies.join(", ")}\`;
}
console.log(greet("Sarah", "Coding", "Gaming", "Music"));
console.log(greet()); // "Hello Guest, your hobbies: "`,
      inputConfigs: [
        { key: 'name', label: 'Name Parameter', type: 'text', defaultValue: 'Alex' },
        { key: 'hobbies', label: 'Rest Arguments (CSV)', type: 'text', defaultValue: 'Reading, Chess' }
      ],
      run: (inputs) => {
        const name = inputs.name || undefined;
        const hobbiesStr = inputs.hobbies || '';
        const hobbiesList = hobbiesStr.split(',').map(s => s.trim()).filter(Boolean);
        const greet = (user = 'Guest', ...tags) => `Hello ${user}! Tags: [${tags.join(' | ')}]`;
        return { result: greet(name, ...hobbiesList), explanation: `Passed rest parameters as array.` };
      }
    },
    {
      id: 'fn-closures',
      name: 'Closures & Scope Chain',
      signature: 'function outer() { return function inner() {} }',
      explanation: 'A closure is a function bundled together with references to its surrounding lexical environment, keeping outer variables alive.',
      example: `function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    getCount: () => count
  };
}
const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount());  // 2`,
      inputConfigs: [
        { key: 'step', label: 'Counter Step Size', type: 'number', defaultValue: '5' }
      ],
      run: (inputs) => {
        const step = Number(inputs.step || 5);
        function makeCounter(s) {
          let c = 0;
          return () => (c += s);
        }
        const myCounter = makeCounter(step);
        const val1 = myCounter();
        const val2 = myCounter();
        return { result: `Call 1: ${val1}, Call 2: ${val2}`, explanation: `State variable 'c' remembered across function calls via closure.` };
      }
    },
    {
      id: 'fn-hof-callbacks',
      name: 'Higher-Order Functions & Callbacks',
      signature: 'function processData(data, callbackFn)',
      explanation: 'A higher-order function takes functions as parameters or returns a function (e.g., map, filter, setTimeout).',
      example: `function calculate(a, b, operationCallback) {
  return operationCallback(a, b);
}

const add = (x, y) => x + y;
const power = (x, y) => Math.pow(x, y);

console.log(calculate(3, 4, add));   // 7
console.log(calculate(2, 8, power)); // 256`,
      inputConfigs: [
        { key: 'operation', label: 'Callback Operation', type: 'select', options: ['Add (a+b)', 'Multiply (a*b)', 'Power (a^b)'], defaultValue: 'Power (a^b)' }
      ],
      run: (inputs) => {
        const a = 3, b = 4;
        const ops = {
          'Add (a+b)': (x, y) => x + y,
          'Multiply (a*b)': (x, y) => x * y,
          'Power (a^b)': (x, y) => Math.pow(x, y)
        };
        const selectedOp = ops[inputs.operation || 'Power (a^b)'];
        return { result: `Result: ${selectedOp(a, b)}`, explanation: `Executed custom callback function.` };
      }
    },
    {
      id: 'fn-iife-this',
      name: 'IIFE & the "this" keyword',
      signature: '(function() { ... })();',
      explanation: 'IIFE (Immediately Invoked Function Expression) executes right after creation. "this" refers to execution context.',
      example: `// IIFE (Private Scope)
const result = (() => {
  const privateToken = "SECRET_123";
  return "Session Token: " + privateToken.slice(0, 6) + "...";
})();
console.log(result);

// Object method "this"
const user = {
  name: "Diana",
  sayHi() { return "Hi, I am " + this.name; }
};
console.log(user.sayHi()); // "Hi, I am Diana"`,
      inputConfigs: [
        { key: 'username', label: 'User Name', type: 'text', defaultValue: 'Diana' }
      ],
      run: (inputs) => {
        const name = inputs.username || 'Diana';
        const user = {
          name,
          greet() { return `Hi, I am ${this.name}`; }
        };
        return { result: user.greet(), explanation: `'this.name' resolved to object property "${name}".` };
      }
    }
  ],

  'dom': [
    {
      id: 'dom-selecting',
      category: 'Selecting Elements',
      name: 'getElementById & querySelector',
      signature: 'document.getElementById(id) | document.querySelector(selector)',
      explanation: 'Finds HTML elements by ID, class, tag, or CSS selector query.',
      example: `const title = document.getElementById("main-title");
const btn = document.querySelector(".submit-btn");
const listItems = document.querySelectorAll("li.item");`,
      inputConfigs: [
        { key: 'selector', label: 'CSS Selector', type: 'text', defaultValue: '#title' }
      ],
      run: (inputs) => {
        return { result: `Selected node matching '${inputs.selector}'`, explanation: `Use live DOM split-sandbox view to inspect rendering!` };
      }
    },
    {
      id: 'dom-modifying',
      category: 'Modifying Elements',
      name: 'textContent, innerHTML & classList',
      signature: 'el.textContent = "Hi" | el.classList.toggle("active")',
      explanation: 'Updates element text, inner HTML markup, CSS inline styles, or class attributes.',
      example: `const card = document.querySelector(".card");
card.textContent = "Updated Content";
card.classList.add("highlight");
card.style.color = "#F7DF1E";`,
      inputConfigs: [],
      run: () => ({ result: 'Updated element properties in DOM.', explanation: 'Check DOM sandbox preview.' })
    },
    {
      id: 'dom-creating-removing',
      category: 'Creating & Removing',
      name: 'createElement, appendChild & remove',
      signature: 'const el = document.createElement("div"); parent.appendChild(el);',
      explanation: 'Dynamically instantiates new DOM nodes, inserts into tree structure, or deletes existing nodes.',
      example: `const newBtn = document.createElement("button");
newBtn.textContent = "Click Me!";
document.body.appendChild(newBtn);
// newBtn.remove(); // Removes from DOM`,
      inputConfigs: [],
      run: () => ({ result: 'Node appended to parent.', explanation: 'Check DOM sandbox preview.' })
    },
    {
      id: 'dom-events',
      category: 'Events',
      name: 'addEventListener & Event Handling',
      signature: 'el.addEventListener("click", (e) => { e.preventDefault(); })',
      explanation: 'Attaches event listeners for clicks, inputs, keypresses, submits, and controls event bubbling.',
      example: `const btn = document.querySelector("#btn");
btn.addEventListener("click", (e) => {
  console.log("Clicked element:", e.target);
  e.preventDefault();
});`,
      inputConfigs: [],
      run: () => ({ result: 'Event listener attached successfully.', explanation: 'Interact with elements in DOM sandbox.' })
    },
    {
      id: 'dom-traversal',
      category: 'Traversal',
      name: 'parentElement, children & closest',
      signature: 'node.parentElement | node.children | node.closest(selector)',
      explanation: 'Navigates DOM hierarchy up to parents/ancestors, down to children, or laterally to adjacent siblings.',
      example: `const item = document.querySelector(".list-item");
const list = item.parentElement;
const card = item.closest(".card-wrapper");`,
      inputConfigs: [],
      run: () => ({ result: 'Navigated DOM parent/ancestor nodes.', explanation: 'Check DOM sandbox preview.' })
    }
  ],

  'async': [
    {
      id: 'async-promises',
      name: 'Promises & .then() / .catch()',
      signature: 'new Promise((resolve, reject) => { ... }).then().catch()',
      explanation: 'A Promise represents an eventual completion or failure of an asynchronous operation and its resulting value.',
      example: `const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data loaded!"), 1000);
  });
};

fetchData()
  .then(data => console.log(data))
  .catch(err => console.error(err));`,
      inputConfigs: [
        { key: 'delay', label: 'Simulated Delay (ms)', type: 'number', defaultValue: '1000' },
        { key: 'shouldFail', label: 'Simulate Error', type: 'select', options: ['No (Resolve)', 'Yes (Reject)'], defaultValue: 'No (Resolve)' }
      ],
      run: async (inputs) => {
        const delay = Number(inputs.delay || 1000);
        const fail = inputs.shouldFail === 'Yes (Reject)';
        return new Promise((resolve) => {
          setTimeout(() => {
            if (fail) {
              resolve({ result: 'Promise Rejected ❌', explanation: 'Error: Simulated network request failure!' });
            } else {
              resolve({ result: 'Promise Resolved ✅: { status: 200, data: "Success!" }', explanation: `Resolved after ${delay}ms simulated delay.` });
            }
          }, Math.min(delay, 2000));
        });
      }
    },
    {
      id: 'async-await',
      name: 'async / await & try...catch',
      signature: 'async function getData() { const res = await promise; }',
      explanation: 'Syntactic sugar over Promises that allows asynchronous code to be written in a synchronous, readable block format.',
      example: `async function getUserProfile() {
  try {
    const user = await fetchMockUser();
    console.log("User:", user.name);
  } catch (error) {
    console.error("Failed to load user:", error.message);
  }
}
getUserProfile();`,
      inputConfigs: [
        { key: 'userName', label: 'Mock User Name', type: 'text', defaultValue: 'Samantha' }
      ],
      run: async (inputs) => {
        const name = inputs.userName || 'Samantha';
        const mockFetch = () => new Promise(r => setTimeout(() => r({ id: 101, name, role: 'Frontend Engineer' }), 600));
        try {
          const user = await mockFetch();
          return { result: JSON.stringify(user, null, 2), explanation: 'Successfully awaited async promise with try/catch.' };
        } catch (e) {
          return { result: 'Error', explanation: e.message };
        }
      }
    },
    {
      id: 'async-promise-combinators',
      name: 'Promise.all, Promise.race & Promise.allSettled',
      signature: 'Promise.all([p1, p2]) | Promise.race([p1, p2])',
      explanation: 'Promise.all waits for all promises to resolve (or 1st reject). Promise.race resolves/rejects as soon as 1st promise settles.',
      example: `const p1 = new Promise(r => setTimeout(() => r("Fast"), 500));
const p2 = new Promise(r => setTimeout(() => r("Slow"), 1500));

Promise.all([p1, p2]).then(results => console.log("All:", results)); // ["Fast", "Slow"]
Promise.race([p1, p2]).then(winner => console.log("Winner:", winner));  // "Fast"`,
      inputConfigs: [
        { key: 'combinator', label: 'Method', type: 'select', options: ['Promise.all', 'Promise.race', 'Promise.allSettled'], defaultValue: 'Promise.race' }
      ],
      run: async (inputs) => {
        const p1 = new Promise(r => setTimeout(() => r('Task 1 (500ms)'), 500));
        const p2 = new Promise(r => setTimeout(() => r('Task 2 (1200ms)'), 1200));
        const mode = inputs.combinator || 'Promise.race';

        if (mode === 'Promise.all') {
          const res = await Promise.all([p1, p2]);
          return { result: JSON.stringify(res), explanation: 'Waited for both promises to resolve.' };
        } else if (mode === 'Promise.race') {
          const res = await Promise.race([p1, p2]);
          return { result: JSON.stringify(res), explanation: 'Returned first settled promise (fastest).' };
        } else {
          const res = await Promise.allSettled([p1, p2]);
          return { result: JSON.stringify(res, null, 2), explanation: 'Returned status for all settled promises.' };
        }
      }
    },
    {
      id: 'async-real-fetch',
      name: 'Live Fetch API (Real Network Call)',
      signature: 'fetch(url).then(res => res.json())',
      explanation: 'Sends actual HTTP network requests to servers to retrieve or send API data.',
      example: `// Live fetch request to JSONPlaceholder API
async function fetchTodo() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await response.json();
  console.log("Fetched Todo:", data);
}
fetchTodo();`,
      inputConfigs: [
        { key: 'todoId', label: 'JSONPlaceholder Todo ID (1-200)', type: 'number', defaultValue: '1' }
      ],
      run: async (inputs) => {
        const id = Number(inputs.todoId || 1);
        try {
          const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const json = await res.json();
          return { result: JSON.stringify(json, null, 2), explanation: `Live HTTP GET request to JSONPlaceholder for Todo #${id} succeeded!` };
        } catch (e) {
          return { result: 'Fetch Error', explanation: `Network error: ${e.message}. Check internet connection.` };
        }
      }
    },
    {
      id: 'async-timers-eventloop',
      name: 'setTimeout, setInterval & Event Loop',
      signature: 'setTimeout(callback, delayMs) | clearTimeout(timerId)',
      explanation: 'Schedules execution of code after delay. Timers are handled by Web APIs and queued in the Macrotask Queue.',
      example: `console.log("1: Synchronous start");

setTimeout(() => {
  console.log("3: setTimeout callback (Macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("2: Promise microtask");
});

console.log("4: Synchronous end");`,
      inputConfigs: [],
      run: () => ({
        result: `1: Sync Start -> 2: Sync End -> 3: Promise (Microtask) -> 4: setTimeout (Macrotask)`,
        explanation: 'Microtasks (Promises) always execute BEFORE Macrotasks (setTimeout)!'
      })
    }
  ],

  'json-map-set': [
    {
      id: 'json-stringify-parse',
      name: 'JSON.stringify & JSON.parse',
      signature: 'JSON.stringify(obj, replacer, space) | JSON.parse(jsonString)',
      explanation: 'JSON.stringify converts JS objects into JSON strings. JSON.parse converts JSON strings back into JS objects.',
      example: `const user = { name: "Sarah", role: "Dev", skills: ["JS", "React"] };

// Convert object to formatted JSON string
const jsonString = JSON.stringify(user, null, 2);
console.log(jsonString);

// Parse JSON string back to object
const restoredObj = JSON.parse(jsonString);
console.log(restoredObj.name); // "Sarah"`,
      inputConfigs: [
        { key: 'indent', label: 'Indentation Spaces', type: 'number', defaultValue: '2' }
      ],
      run: (inputs) => {
        const obj = { project: 'JSMethods Playground', author: 'Eskillsweb LLP', active: true };
        const spaces = Number(inputs.indent || 2);
        const jsonStr = JSON.stringify(obj, null, spaces);
        return { result: jsonStr, explanation: `Serialized JS object to formatted JSON string.` };
      }
    },
    {
      id: 'map-collection',
      name: 'Map (set, get, has, delete, size)',
      signature: 'const map = new Map(); map.set(key, val); map.get(key);',
      explanation: 'A Map holds key-value pairs where ANY value (objects, functions, primitives) can be used as either a key or a value.',
      example: `const userMap = new Map();
const objKey = { id: 1 };

userMap.set("name", "Alice");
userMap.set(objKey, "Secret Admin Role");

console.log(userMap.get("name")); // "Alice"
console.log(userMap.get(objKey)); // "Secret Admin Role"
console.log(userMap.size);        // 2
console.log(userMap.has("name")); // true`,
      inputConfigs: [
        { key: 'newKey', label: 'New Key Name', type: 'text', defaultValue: '"role"' },
        { key: 'newVal', label: 'Value', type: 'text', defaultValue: '"Senior Architect"' }
      ],
      run: (inputs) => {
        const myMap = new Map();
        myMap.set('theme', 'dark');
        myMap.set('version', '2.0');
        const k = inputs.newKey || 'role';
        const v = inputs.newVal || 'Senior Architect';
        myMap.set(k.replace(/"/g, ''), v);
        const entries = Array.from(myMap.entries());
        return { result: `Map Size: ${myMap.size} | Entries: ${JSON.stringify(entries)}`, explanation: `Added key-value pair to Map collection.` };
      }
    },
    {
      id: 'set-collection',
      name: 'Set (add, has, delete, size & Deduplication)',
      signature: 'const set = new Set(iterable); set.add(val); set.has(val);',
      explanation: 'A Set is a collection of UNIQUE values. Adding duplicate values is automatically ignored. Ideal for deduplicating arrays.',
      example: `const numbers = [1, 2, 2, 3, 4, 4, 4, 5];
const uniqueSet = new Set(numbers);
uniqueSet.add(6);

console.log(Array.from(uniqueSet)); // [1, 2, 3, 4, 5, 6]
console.log(uniqueSet.has(3));      // true
console.log(uniqueSet.size);       // 6`,
      inputConfigs: [
        { key: 'duplicates', label: 'Array with Duplicates', type: 'text', defaultValue: '1, 2, 2, 3, 3, 3, 4, 5, 5' }
      ],
      run: (inputs) => {
        const raw = (inputs.duplicates || '1,2,2,3,3,3,4,5,5').split(',').map(s => s.trim());
        const set = new Set(raw);
        const deduplicatedArray = Array.from(set);
        return {
          result: `Original: [${raw.join(', ')}] -> Unique Set: [${deduplicatedArray.join(', ')}] (Size: ${set.size})`,
          explanation: `Set automatically filtered out duplicate entries!`
        };
      }
    }
  ]
};
