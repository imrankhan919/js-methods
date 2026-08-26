// Quiz question dataset for JSMethods Playground
// Contains topic-specific quizzes (4-6 questions per topic) and a master final quiz.

export const TOPIC_QUIZZES = {
  'variables-datatypes': {
    title: 'Variables & Data Types Quiz',
    questions: [
      {
        question: 'Which variable keyword is block-scoped and cannot be re-assigned?',
        options: ['var', 'let', 'const', 'global'],
        correctIndex: 2,
        explanation: 'const is block-scoped and locked upon initialization. Any re-assignment throws a TypeError.'
      },
      {
        question: 'What does typeof null evaluate to in JavaScript?',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        correctIndex: 2,
        explanation: 'typeof null returns "object". This is a historical bug from the first version of JS, maintained for backwards compatibility.'
      },
      {
        question: 'Which of the following is a FALSY value in JavaScript?',
        options: ['[] (empty array)', '{} (empty object)', '"0" (string zero)', '0 (number zero)'],
        correctIndex: 3,
        explanation: '0, "", null, undefined, NaN, false, and 0n are falsy. Empty objects and empty arrays are truthy!'
      },
      {
        question: 'What occurs when accessing a "let" variable before its declaration line?',
        options: ['Returns undefined', 'Throws ReferenceError (Temporal Dead Zone)', 'Returns null', 'Creates global variable'],
        correctIndex: 1,
        explanation: 'let and const exist in the Temporal Dead Zone (TDZ) from entering block scope until declared, throwing a ReferenceError.'
      },
      {
        question: 'What is the primary difference between Primitive types and Reference types?',
        options: [
          'Primitives are stored by value; Reference types are stored by memory pointer.',
          'Primitives can be mutated; Reference types cannot.',
          'Reference types are always numbers.',
          'Primitives do not have typeof values.'
        ],
        correctIndex: 0,
        explanation: 'Primitives (strings, numbers, booleans, etc.) copy actual values. Reference objects share memory addresses.'
      }
    ]
  },

  'operators': {
    title: 'Operators Quiz',
    questions: [
      {
        question: 'What is the output of 5 == "5" vs 5 === "5"?',
        options: [
          'true and true',
          'true and false',
          'false and true',
          'false and false'
        ],
        correctIndex: 1,
        explanation: '== performs type coercion ("5" becomes 5 -> true). === checks type strictly (number vs string -> false).'
      },
      {
        question: 'Which value is returned by (0 ?? 10)?',
        options: ['10', '0', 'undefined', 'null'],
        correctIndex: 1,
        explanation: 'The nullish coalescing operator (??) only falls back to right operand if left is null or undefined. Since 0 is neither, 0 is returned.'
      },
      {
        question: 'What does optional chaining (user?.address?.zip) prevent?',
        options: ['Syntax errors', 'TypeError when property is nullish', 'Memory leaks', 'Infinite loops'],
        correctIndex: 1,
        explanation: 'Optional chaining returns undefined instead of throwing a TypeError when accessing properties on null/undefined.'
      },
      {
        question: 'What does the spread operator [...arr1, ...arr2] do?',
        options: [
          'Combines two arrays by unpacking elements into a new array',
          'Deletes duplicate elements',
          'Converts strings to numbers',
          'Sorts elements'
        ],
        correctIndex: 0,
        explanation: 'The spread operator (...) expands iterable elements into array or object literals.'
      }
    ]
  },

  'strings': {
    title: 'String Methods Quiz',
    questions: [
      {
        question: 'What is the result of "JavaScript".at(-1)?',
        options: ['"J"', '"t"', 'undefined', 'Error'],
        correctIndex: 1,
        explanation: '.at(-1) returns the last character of a string, allowing negative indices.'
      },
      {
        question: 'How does slice(1, 4) behave on "Hello World"?',
        options: ['Returns "Hell"', 'Returns "ell"', 'Returns "ello"', 'Returns "Hello"'],
        correctIndex: 1,
        explanation: 'slice(start, end) extracts characters from index 1 up to (excluding) index 4 ("ell").'
      },
      {
        question: 'Which method replaces ALL occurrences of a substring without regular expressions?',
        options: ['replace()', 'replaceAll()', 'substitute()', 'change()'],
        correctIndex: 1,
        explanation: 'replaceAll() was introduced in ES2021 to swap all substring occurrences cleanly.'
      },
      {
        question: 'What does "7".padStart(3, "0") return?',
        options: ['"700"', '"007"', '"7.00"', '"07"'],
        correctIndex: 1,
        explanation: 'padStart pads the beginning of the string with "0" until total length 3 is reached -> "007".'
      }
    ]
  },

  'numbers-math': {
    title: 'Numbers & Math Quiz',
    questions: [
      {
        question: 'What does parseInt("42.95px") return?',
        options: ['42.95', '42', 'NaN', 'Error'],
        correctIndex: 1,
        explanation: 'parseInt reads numeric digits from start of string until first non-digit character (the decimal point or "p"), returning integer 42.'
      },
      {
        question: 'How does Math.floor(-3.1) behave?',
        options: ['-3', '-4', '3', '0'],
        correctIndex: 1,
        explanation: 'Math.floor always rounds DOWN to the next lower integer, so -3.1 becomes -4.'
      },
      {
        question: 'Which method returns a string representation of a number with a fixed number of decimals?',
        options: ['toFixed()', 'toPrecision()', 'round()', 'floor()'],
        correctIndex: 0,
        explanation: 'toFixed(digits) formats number using fixed-point notation and returns a string.'
      },
      {
        question: 'How do you generate a random integer between 1 and 10 (inclusive)?',
        options: [
          'Math.random() * 10',
          'Math.floor(Math.random() * 10) + 1',
          'Math.ceil(Math.random() * 10)',
          'Both B and C'
        ],
        correctIndex: 3,
        explanation: 'Both Math.floor(Math.random() * 10) + 1 and Math.ceil(Math.random() * 10) produce 1..10.'
      }
    ]
  },

  'arrays': {
    title: 'Array Methods Quiz',
    questions: [
      {
        question: 'Which of the following array methods MUTATES the original array in place?',
        options: ['map()', 'filter()', 'splice()', 'slice()'],
        correctIndex: 2,
        explanation: 'splice() modifies original array content. map(), filter(), and slice() return brand new arrays.'
      },
      {
        question: 'What does the map() method return?',
        options: ['A single accumulated number', 'A new array with transformed elements', 'A boolean', 'undefined'],
        correctIndex: 1,
        explanation: 'map() calls callback on every item and returns a new transformed array of equal length.'
      },
      {
        question: 'What is the primary difference between slice() and splice()?',
        options: [
          'slice is non-mutating; splice mutates original array',
          'splice works only on strings',
          'slice mutates array; splice does not',
          'They are identical'
        ],
        correctIndex: 0,
        explanation: 'slice(start, end) copies elements without modifying original. splice(start, count) alters original array.'
      },
      {
        question: 'Which ES2023 method returns a sorted copy of an array without mutating the original?',
        options: ['sort()', 'toSorted()', 'sortCopy()', 'sorted()'],
        correctIndex: 1,
        explanation: 'toSorted() is an ES2023 non-mutating copy method.'
      },
      {
        question: 'What does array.reduce((acc, curr) => acc + curr, 0) do on [10, 20, 30]?',
        options: ['Returns [10, 20, 30]', 'Returns sum 60', 'Returns 30', 'Throws error'],
        correctIndex: 1,
        explanation: 'reduce accumulates elements into a single value starting from initial value 0 -> 60.'
      }
    ]
  },

  'objects': {
    title: 'Objects Quiz',
    questions: [
      {
        question: 'What does Object.keys({ a: 1, b: 2 }) return?',
        options: ['[1, 2]', '["a", "b"]', '[["a", 1], ["b", 2]]', '"{ a, b }"'],
        correctIndex: 1,
        explanation: 'Object.keys returns an array of object key property names.'
      },
      {
        question: 'What happens if you try to mutate an object after Object.freeze(obj)?',
        options: [
          'Properties are added anyway',
          'Property mutation is silently ignored (or throws in strict mode)',
          'Object is deleted',
          'Returns null'
        ],
        correctIndex: 1,
        explanation: 'Object.freeze prevents addition, deletion, or modification of properties.'
      },
      {
        question: 'Which method checks if an object owns a property directly (not inherited)?',
        options: ['Object.hasOwn(obj, prop)', 'obj.includes(prop)', 'Object.exists(prop)', 'obj.find(prop)'],
        correctIndex: 0,
        explanation: 'Object.hasOwn(obj, prop) (or obj.hasOwnProperty) verifies direct property ownership.'
      },
      {
        question: 'Which feature extracts object properties into variables: const { name, age } = user;?',
        options: ['Object spread', 'Object destructuring', 'Object assign', 'Object freezing'],
        correctIndex: 1,
        explanation: 'Object destructuring syntax unpacks key values directly into scoped variables.'
      }
    ]
  },

  'functions': {
    title: 'Functions Quiz',
    questions: [
      {
        question: 'How do arrow functions handle the "this" keyword compared to regular functions?',
        options: [
          'Arrow functions bind "this" dynamically at invocation time',
          'Arrow functions inherit "this" lexically from surrounding parent scope',
          'Arrow functions set "this" to null always',
          'Arrow functions create new global "this"'
        ],
        correctIndex: 1,
        explanation: 'Arrow functions do not have their own "this". They inherit "this" from enclosing lexical context.'
      },
      {
        question: 'What is a Closure in JavaScript?',
        options: [
          'A method to close browser windows',
          'A function that retains access to variables from its parent lexical scope even after parent function has returned',
          'A function without arguments',
          'A loop termination condition'
        ],
        correctIndex: 1,
        explanation: 'Closures pair a function with its lexical environment scope variables.'
      },
      {
        question: 'What does the rest parameter (...args) do in a function signature?',
        options: [
          'Pauses function execution',
          'Collects remaining passed arguments into a real array',
          'Clears function arguments',
          'Converts parameters to strings'
        ],
        correctIndex: 1,
        explanation: 'Rest parameters (...) collect variable numbers of arguments into an array.'
      },
      {
        question: 'What is an IIFE?',
        options: [
          'Integrated Internal Function Element',
          'Immediately Invoked Function Expression',
          'Instance Interface For Execution',
          'Indexed Iterative Loop Expression'
        ],
        correctIndex: 1,
        explanation: 'IIFE (Immediately Invoked Function Expression) executes right after definition: (function() { ... })();'
      }
    ]
  },

  'dom': {
    title: 'DOM Manipulation Quiz',
    questions: [
      {
        question: 'Which query selector returns a static NodeList of all matching HTML elements?',
        options: ['document.getElementById()', 'document.querySelector()', 'document.querySelectorAll()', 'document.getElementsByClassName()'],
        correctIndex: 2,
        explanation: 'querySelectorAll returns a static NodeList containing all element matches.'
      },
      {
        question: 'What is the safe property to update element text content without evaluating HTML markup?',
        options: ['innerHTML', 'textContent', 'outerHTML', 'write()'],
        correctIndex: 1,
        explanation: 'textContent safely updates plain text without parsing HTML tags (preventing XSS).'
      },
      {
        question: 'How do you prevent a form submit button from reloading the page?',
        options: ['event.stopPropagation()', 'event.preventDefault()', 'event.stop()', 'return false;'],
        correctIndex: 1,
        explanation: 'event.preventDefault() cancels default browser actions like form submissions or link navigation.'
      },
      {
        question: 'Which method toggles a CSS class on an element (adds if missing, removes if present)?',
        options: ['element.classList.toggle("active")', 'element.className.switch("active")', 'element.style.toggle("active")', 'element.setAttribute("class")'],
        correctIndex: 0,
        explanation: 'classList.toggle() cleanly handles class toggling.'
      }
    ]
  },

  'async': {
    title: 'Asynchronous JS Quiz',
    questions: [
      {
        question: 'In what order do synchronous code, Promises (microtasks), and setTimeout (macrotasks) execute?',
        options: [
          'setTimeout -> Promise -> Synchronous',
          'Synchronous -> Promise microtasks -> setTimeout macrotasks',
          'Promise -> setTimeout -> Synchronous',
          'All run concurrently at exact same millisecond'
        ],
        correctIndex: 1,
        explanation: 'Event Loop priority: Synchronous call stack runs first, then Microtask Queue (Promises), then Macrotask Queue (setTimeout).'
      },
      {
        question: 'What does await do inside an async function?',
        options: [
          'Pauses execution of async function until Promise settles',
          'Blocks main browser UI thread',
          'Converts async function to worker thread',
          'Deletes promise object'
        ],
        correctIndex: 0,
        explanation: 'await pauses async function execution non-blockingly until Promise resolves/rejects.'
      },
      {
        question: 'Which Promise combinator waits for ALL promises to resolve or first rejection?',
        options: ['Promise.race()', 'Promise.any()', 'Promise.all()', 'Promise.allSettled()'],
        correctIndex: 2,
        explanation: 'Promise.all resolves when ALL promises resolve or rejects immediately on 1st error.'
      },
      {
        question: 'What does fetch() return by default?',
        options: ['Direct JSON object', 'A Promise resolving to Response object', 'Plain text string', 'DOM node'],
        correctIndex: 1,
        explanation: 'fetch() returns a Promise that resolves to an HTTP Response object (requiring .json() or .text()).'
      }
    ]
  },

  'json-map-set': {
    title: 'JSON, Map & Set Quiz',
    questions: [
      {
        question: 'What is the main advantage of Map over standard JS Objects for key-value storage?',
        options: [
          'Map keys can be of ANY data type (including objects/functions)',
          'Map is faster for plain strings only',
          'Map cannot be iterated',
          'Objects do not support string keys'
        ],
        correctIndex: 0,
        explanation: 'Map keys can be primitives, objects, or functions, whereas object keys are converted to strings.'
      },
      {
        question: 'How do you remove duplicates from an array [1, 2, 2, 3] using Set?',
        options: [
          'Array.from(new Set([1, 2, 2, 3]))',
          'new Set().filterDuplicates()',
          'JSON.stringify(Set)',
          '[1, 2, 2, 3].dedupe()'
        ],
        correctIndex: 0,
        explanation: 'Passing array to new Set() filters duplicates, and Array.from() or spread converts it back to an array.'
      },
      {
        question: 'What does JSON.stringify({ a: 1 }, null, 2) do?',
        options: [
          'Converts object to string formatted with 2 spaces indentation',
          'Deletes property a',
          'Multiplies values by 2',
          'Throws SyntaxError'
        ],
        correctIndex: 0,
        explanation: 'The 3rd argument of JSON.stringify controls output space formatting for readable pretty-printing.'
      },
      {
        question: 'Which property returns the element count of a Map or Set collection?',
        options: ['length', 'count', 'size', 'capacity'],
        correctIndex: 2,
        explanation: 'Both Map and Set use the .size property (unlike arrays which use .length).'
      }
    ]
  }
};

// Combined Final Master Quiz
export const FINAL_QUIZ = {
  title: 'JSMethods Master Certification Quiz',
  questions: [
    {
      question: 'Which statement accurately describes Temporal Dead Zone (TDZ)?',
      options: [
        'The period between entering block scope and evaluating let/const variable declaration',
        'A memory garbage collection delay',
        'An async fetch request timeout',
        'A deprecated var feature'
      ],
      correctIndex: 0,
      explanation: 'TDZ blocks accessing let/const variables prior to declaration line.'
    },
    {
      question: 'What is the result of [1, 2, 3].map(n => n * 2).filter(n => n > 3)?',
      options: ['[2, 4, 6]', '[4, 6]', '[6]', '[2, 3]'],
      correctIndex: 1,
      explanation: 'map produces [2, 4, 6], and filter retains numbers > 3 -> [4, 6].'
    },
    {
      question: 'How does Object.freeze() differ from const declaration?',
      options: [
        'const locks variable binding; Object.freeze renders object property values immutable',
        'They are identical',
        'Object.freeze works on numbers; const works on objects',
        'const mutates objects'
      ],
      correctIndex: 0,
      explanation: 'const prevents reassigning the variable identifier. Object.freeze prevents mutating object key contents.'
    },
    {
      question: 'In the Event Loop, where are Promise .then() callbacks processed?',
      options: ['Call Stack', 'Microtask Queue', 'Macrotask Queue', 'Web Workers'],
      correctIndex: 1,
      explanation: 'Promise handlers (.then/.catch) are placed into Microtask Queue and executed before Macrotask Queue (timers).'
    },
    {
      question: 'What is the safe non-mutating method to modify one element of an array at index i in ES2023?',
      options: ['arr.with(i, val)', 'arr.splice(i, 1, val)', 'arr.replace(i, val)', 'arr[i] = val'],
      correctIndex: 0,
      explanation: 'arr.with(index, value) returns a new array with item substituted without mutating original.'
    },
    {
      question: 'What does the optional chaining operator user?.profile?.name evaluate to if profile is null?',
      options: ['TypeError', 'undefined', 'null', '""'],
      correctIndex: 1,
      explanation: 'Optional chaining safely short-circuits to undefined when intermediate references are null/undefined.'
    }
  ]
};
