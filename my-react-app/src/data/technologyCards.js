const technologyCards = [
  {
    slug: 'playwright',
    title: 'Playwright',
    description: 'Browser automation and end-to-end testing for modern web applications.',
    questions: [
      {
        id: 1,
        question: 'What is Playwright?',
        answer:
          'Playwright is a browser automation framework used to test web applications across Chromium, Firefox, and WebKit with a single API.',
        code: "import { chromium } from 'playwright';\n\nconst browser = await chromium.launch();\nconst page = await browser.newPage();\nawait page.goto('https://example.com');\nawait browser.close();",
      },
      {
        id: 2,
        question: 'Why do teams choose Playwright over older E2E tools?',
        answer:
          'Playwright provides built in auto waiting, strong locator APIs, parallel execution, trace viewer, video and screenshot support, and first class multi browser testing.',
        code: "import { test, expect } from '@playwright/test';\n\ntest('auto waiting demo', async ({ page }) => {\n  await page.goto('https://example.com');\n  await page.getByRole('button', { name: 'Submit' }).click();\n  await expect(page.getByText('Success')).toBeVisible();\n});",
      },
      {
        id: 3,
        question: 'Which browsers does Playwright support?',
        answer:
          'Playwright supports Chromium, Firefox, and WebKit, which helps validate the same flow across multiple browser engines.',
        code: "// playwright.config.js\nprojects: [\n  { name: 'chromium', use: { browserName: 'chromium' } },\n  { name: 'firefox', use: { browserName: 'firefox' } },\n  { name: 'webkit', use: { browserName: 'webkit' } },\n];",
      },
      {
        id: 4,
        question: 'What is auto waiting in Playwright?',
        answer:
          'Playwright waits for elements to be visible, stable, and actionable before actions like click and type, reducing flaky timing failures.',
        code: "await page.goto('https://example.com');\nawait page.getByRole('button', { name: 'Login' }).click();\n// click waits for visibility/actionability automatically",
      },
      {
        id: 5,
        question: 'Can Playwright be used with JavaScript and TypeScript?',
        answer:
          'Yes. Playwright has excellent support for JavaScript and TypeScript and also provides language bindings for Java, Python, and .NET.',
        code: "// JavaScript\nconst { test } = require('@playwright/test');\n\n// TypeScript\nimport { test } from '@playwright/test';",
      },
      {
        id: 6,
        question: 'What is the difference between browser, context, and page?',
        answer:
          'Browser is the engine instance, browser context is an isolated session like an incognito profile, and page is a single tab inside a context.',
        code: "const browser = await chromium.launch();\nconst context = await browser.newContext();\nconst page = await context.newPage();",
      },
      {
        id: 7,
        question: 'Why is BrowserContext important for testing?',
        answer:
          'It isolates cookies, local storage, and permissions so tests do not share state and can run independently in parallel.',
        code: "const contextA = await browser.newContext();\nconst contextB = await browser.newContext();\n// session data is isolated between contextA and contextB",
      },
      {
        id: 8,
        question: 'What are Playwright locators?',
        answer:
          'Locators are lazy query objects that find elements at action time, helping tests stay reliable as the DOM changes.',
        code: "const submitBtn = page.getByRole('button', { name: 'Submit' });\nawait submitBtn.click();",
      },
      {
        id: 9,
        question: 'Which locator strategy is recommended first?',
        answer:
          'Prefer user facing locators like getByRole, getByLabel, getByPlaceholder, and getByText before CSS or XPath selectors.',
        code: "await page.getByRole('textbox', { name: 'Email' }).fill('a@b.com');\nawait page.getByLabel('Password').fill('secret');\nawait page.getByRole('button', { name: 'Sign in' }).click();",
      },
      {
        id: 10,
        question: 'What is strict mode behavior for locators?',
        answer:
          'By default Playwright expects a locator action target to be unique and throws an error when multiple elements match.',
        code: "// Fails if multiple 'Save' buttons match\nawait page.getByRole('button', { name: 'Save' }).click();",
      },
      {
        id: 11,
        question: 'How do you handle dynamic elements in Playwright?',
        answer:
          'Use robust locators and assertions with expect plus auto waiting rather than fixed sleeps; avoid waitForTimeout in normal test flow.',
        code: "await page.getByRole('button', { name: 'Load Data' }).click();\nawait expect(page.getByText('Loaded')).toBeVisible();",
      },
      {
        id: 12,
        question: 'What is Playwright Test?',
        answer:
          'Playwright Test is the built in test runner that provides fixtures, parallelism, retries, projects, reporting, and tracing.',
        code: "import { test, expect } from '@playwright/test';\n\ntest('home title', async ({ page }) => {\n  await page.goto('https://example.com');\n  await expect(page).toHaveTitle(/Example/);\n});",
      },
      {
        id: 13,
        question: 'How do projects work in Playwright config?',
        answer:
          'Projects let you run the same test suite with different browser, device, locale, or environment settings in one command.',
        code: "// playwright.config.js\nprojects: [\n  { name: 'chrome-en', use: { browserName: 'chromium', locale: 'en-US' } },\n  { name: 'firefox-fr', use: { browserName: 'firefox', locale: 'fr-FR' } },\n];",
      },
      {
        id: 14,
        question: 'How can you run tests in parallel?',
        answer:
          'Set workers in config or CLI; Playwright distributes test files across workers and isolates them with independent browser contexts.',
        code: "// playwright.config.js\nworkers: 4\n\n// CLI\n// npx playwright test --workers=4",
      },
      {
        id: 15,
        question: 'What are retries and when should you use them?',
        answer:
          'Retries rerun failed tests to reduce transient failures in CI, but they should not hide real bugs and flaky tests must still be fixed.',
        code: "// playwright.config.js\nretries: process.env.CI ? 2 : 0",
      },
      {
        id: 16,
        question: 'How do hooks work in Playwright Test?',
        answer:
          'Use test.beforeAll, beforeEach, afterEach, and afterAll for setup and cleanup at suite or test level.',
        code: "test.beforeEach(async ({ page }) => {\n  await page.goto('https://example.com/login');\n});\n\ntest.afterEach(async ({ page }) => {\n  await page.context().clearCookies();\n});",
      },
      {
        id: 17,
        question: 'What are fixtures in Playwright?',
        answer:
          'Fixtures are reusable test dependencies such as page, context, API clients, or custom setup logic injected into tests.',
        code: "import { test as base } from '@playwright/test';\n\nexport const test = base.extend({\n  baseUrl: async ({}, use) => use('https://example.com'),\n});",
      },
      {
        id: 18,
        question: 'How do you capture screenshots in Playwright?',
        answer:
          'Use page.screenshot for manual capture, or enable screenshot options in Playwright Test to capture on failure or always.',
        code: "await page.screenshot({ path: 'home.png', fullPage: true });",
      },
      {
        id: 19,
        question: 'What is trace viewer and why is it useful?',
        answer:
          'Trace viewer records actions, network, DOM snapshots, and console logs so failures can be debugged step by step after CI runs.',
        code: "// playwright.config.js\nuse: {\n  trace: 'on-first-retry',\n}",
      },
      {
        id: 20,
        question: 'How do you intercept network requests?',
        answer:
          'Use page.route or context.route to block, modify, or mock requests and route.fulfill to return custom responses.',
        code: "await page.route('**/api/users', async (route) => {\n  await route.fulfill({\n    status: 200,\n    body: JSON.stringify([{ id: 1, name: 'Alex' }]),\n  });\n});",
      },
      {
        id: 21,
        question: 'What is the use of APIRequestContext in Playwright?',
        answer:
          'APIRequestContext allows direct API testing and setup calls without the UI, useful for fast data creation and backend checks.',
        code: "const response = await request.post('/api/login', {\n  data: { username: 'admin', password: 'admin123' },\n});\nexpect(response.ok()).toBeTruthy();",
      },
      {
        id: 22,
        question: 'How do you test file upload and download?',
        answer:
          'Use setInputFiles for uploads and waitForEvent with download events for files generated by the application.',
        code: "await page.setInputFiles('input[type=file]', 'tests/data/file.pdf');\nconst downloadPromise = page.waitForEvent('download');\nawait page.getByRole('button', { name: 'Export' }).click();\nconst download = await downloadPromise;",
      },
      {
        id: 23,
        question: 'How do you handle multiple tabs or popups?',
        answer:
          'Wait for popup events and interact with the new Page object; each tab is represented by its own page instance.',
        code: "const popupPromise = page.waitForEvent('popup');\nawait page.getByText('Open Report').click();\nconst popup = await popupPromise;\nawait popup.getByRole('heading', { name: 'Report' }).isVisible();",
      },
      {
        id: 24,
        question: 'How can you test iframes in Playwright?',
        answer:
          'Use frameLocator to target elements inside iframes with stable scoped locators and assertions.',
        code: "const frame = page.frameLocator('#payment-frame');\nawait frame.getByPlaceholder('Card number').fill('4111111111111111');",
      },
      {
        id: 25,
        question: 'How do you manage authentication efficiently?',
        answer:
          'Log in once and save storage state, then reuse it across tests to avoid repeated UI login and speed up execution.',
        code: "// save auth state\nawait page.context().storageState({ path: 'auth.json' });\n\n// playwright.config.js\nuse: { storageState: 'auth.json' }",
      },
      {
        id: 26,
        question: 'What is headless vs headed mode?',
        answer:
          'Headless runs without visible UI and is faster for CI; headed shows the browser window and is useful for debugging.',
        code: "// Headless (default)\nawait chromium.launch();\n\n// Headed\nawait chromium.launch({ headless: false });",
      },
      {
        id: 27,
        question: 'How do you run Playwright tests in CI pipelines?',
        answer:
          'Install browsers, run tests with npx playwright test, collect artifacts like traces and reports, and fail the pipeline on failures.',
        code: "# CI commands\nnpx playwright install --with-deps\nnpx playwright test\nnpx playwright show-report",
      },
      {
        id: 28,
        question: 'What reports are available in Playwright Test?',
        answer:
          'Playwright supports HTML, list, dot, JSON, and JUnit style reports, making integration with CI tools straightforward.',
        code: "// playwright.config.js\nreporter: [\n  ['list'],\n  ['html'],\n  ['junit', { outputFile: 'results.xml' }],\n]",
      },
      {
        id: 29,
        question: 'How do you reduce flaky tests in Playwright?',
        answer:
          'Use resilient locators, explicit assertions, stable test data, proper isolation, and avoid hard waits or dependence on test order.',
        code: "await expect(page.getByRole('status')).toHaveText('Completed');\n// avoid: await page.waitForTimeout(5000);",
      },
      {
        id: 30,
        question: 'What is a good Playwright framework structure for large projects?',
        answer:
          'Use page object models or component helpers, centralize config and fixtures, separate smoke and regression suites, and keep tests independent and readable.',
        code: "tests/\n  auth.spec.ts\n  checkout.spec.ts\npages/\n  LoginPage.ts\n  CheckoutPage.ts\nfixtures/\n  test-fixtures.ts",
      },
      {
        id: 31,
        question: 'What are the types of selectors in Playwright?',
        answer:
          'Playwright supports role selectors, text selectors, label and placeholder selectors, test id selectors, CSS selectors, and XPath selectors. In interviews, mention that role and user-facing selectors are preferred for reliability and accessibility alignment.',
        code: "await page.getByRole('button', { name: 'Save' }).click();\nawait page.getByText('Welcome').isVisible();\nawait page.getByLabel('Email').fill('user@test.com');\nawait page.getByTestId('submit-btn').click();\nawait page.locator('.card .title').first().click();\nawait page.locator('//button[text()=\"Delete\"]').click();",
      },
    ],
  },
  {
    slug: 'java',
    title: 'Java',
    description: 'A widely used language for backend systems, enterprise apps, and APIs.',
    questions: [
      {
        id: 1,
        question: 'What are the main features of Java?',
        answer:
          'Java is object-oriented, platform independent through JVM, strongly typed, and has automatic memory management with garbage collection.',
        code: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello Java");\n  }\n}',
      },
      {
        id: 2,
        question: 'What is JVM, JRE, and JDK?',
        answer:
          'JVM runs bytecode, JRE provides runtime libraries plus JVM, and JDK includes JRE with development tools like javac and javadoc.',
        code: '// Compile\n// javac Main.java\n\n// Run\n// java Main',
      },
      {
        id: 3,
        question: 'What is the difference between == and equals()?',
        answer:
          '== compares references for objects, while equals() compares object content when implemented properly.',
        code: 'String a = new String("java");\nString b = new String("java");\nSystem.out.println(a == b);      // false\nSystem.out.println(a.equals(b)); // true',
      },
      {
        id: 4,
        question: 'What is method overloading and overriding?',
        answer:
          'Overloading means same method name with different parameters in same class. Overriding means child class provides new implementation of parent method.',
        code: 'class A {\n  void show() { System.out.println("A"); }\n}\n\nclass B extends A {\n  @Override\n  void show() { System.out.println("B"); }\n}',
      },
      {
        id: 5,
        question: 'What are access modifiers in Java?',
        answer:
          'public, protected, default, and private control visibility across classes, packages, and inheritance hierarchies.',
        code: 'public class User {\n  private String name;\n  protected int age;\n  public String getName() { return name; }\n}',
      },
      {
        id: 6,
        question: 'What is the difference between ArrayList and LinkedList?',
        answer:
          'ArrayList provides fast random access, while LinkedList is better for frequent insertions and deletions in the middle.',
        code: 'List<String> arr = new ArrayList<>();\nList<String> link = new LinkedList<>();\narr.add("A");\nlink.add("B");',
      },
      {
        id: 7,
        question: 'What is exception handling in Java?',
        answer:
          'Java handles runtime issues using try, catch, finally, throw, and throws to maintain stable program flow.',
        code: 'try {\n  int x = 10 / 0;\n} catch (ArithmeticException ex) {\n  System.out.println("Error: " + ex.getMessage());\n} finally {\n  System.out.println("Done");\n}',
      },
      {
        id: 8,
        question: 'What is a final keyword used for?',
        answer:
          'final variable cannot be reassigned, final method cannot be overridden, and final class cannot be extended.',
        code: 'final class Utility {\n  public static final String APP_NAME = "Demo";\n}',
      },
      {
        id: 9,
        question: 'What is multithreading in Java?',
        answer:
          'Multithreading allows concurrent task execution using Thread class, Runnable, and modern executors.',
        code: 'Thread t = new Thread(() -> System.out.println("Running"));\nt.start();',
      },
      {
        id: 10,
        question: 'What is Stream API in Java?',
        answer:
          'Stream API processes collections in a functional style with map, filter, reduce, and collect operations.',
        code: 'List<Integer> nums = Arrays.asList(1, 2, 3, 4);\nList<Integer> even = nums.stream()\n  .filter(n -> n % 2 == 0)\n  .map(n -> n * 10)\n  .collect(Collectors.toList());',
      },
      {
        id: 11,
        question: 'What is the difference between HashMap and Hashtable?',
        answer:
          'HashMap is not synchronized and allows null keys/values, while Hashtable is synchronized and does not allow null.',
        code: 'Map<String, Integer> map = new HashMap<>();\nmap.put("a", 1);',
      },
      {
        id: 12,
        question: 'What is dependency injection in Spring (Java interview)?',
        answer:
          'Dependency injection means objects receive required dependencies from container instead of creating them directly, improving testability and decoupling.',
        code: '@Service\nclass OrderService {\n  private final PaymentService paymentService;\n\n  OrderService(PaymentService paymentService) {\n    this.paymentService = paymentService;\n  }\n}',
      },
    ],
  },
  {
    slug: 'js',
    title: 'JS',
    description: 'JavaScript powers interactive user interfaces and full-stack web development.',
    questions: [
      {
        id: 1,
        question: 'What is the difference between var, let, and const?',
        answer:
          'var is function-scoped and can be redeclared. let and const are block-scoped, with const preventing reassignment.',
        code: 'var a = 1;\nlet b = 2;\nconst c = 3;\n\n// c = 4; // error',
      },
      {
        id: 2,
        question: 'What are closures in JavaScript?',
        answer:
          'A closure is a function that remembers variables from its outer scope even after the outer function has finished execution.',
        code: 'function counter() {\n  let count = 0;\n  return function () {\n    count += 1;\n    return count;\n  };\n}\n\nconst inc = counter();\nconsole.log(inc()); // 1',
      },
      {
        id: 3,
        question: 'What is event loop in JavaScript?',
        answer:
          'The event loop coordinates call stack and callback queues, enabling non-blocking asynchronous execution.',
        code: 'console.log("start");\nsetTimeout(() => console.log("timeout"), 0);\nPromise.resolve().then(() => console.log("promise"));\nconsole.log("end");',
      },
      {
        id: 4,
        question: 'What is the difference between == and ===?',
        answer:
          '== does type coercion before comparison, while === compares both type and value strictly.',
        code: 'console.log(5 == "5");  // true\nconsole.log(5 === "5"); // false',
      },
      {
        id: 5,
        question: 'What are arrow functions?',
        answer:
          'Arrow functions provide shorter syntax and lexical this binding, useful in callbacks and functional operations.',
        code: 'const nums = [1, 2, 3];\nconst doubled = nums.map((n) => n * 2);',
      },
      {
        id: 6,
        question: 'What is destructuring in JavaScript?',
        answer:
          'Destructuring extracts values from arrays or objects into distinct variables in a concise way.',
        code: 'const user = { name: "Ashu", age: 25 };\nconst { name, age } = user;\n\nconst arr = [10, 20];\nconst [x, y] = arr;',
      },
      {
        id: 7,
        question: 'What are promises in JavaScript?',
        answer:
          'A Promise represents eventual completion or failure of an asynchronous operation and provides then/catch/finally handlers.',
        code: 'fetch("/api/data")\n  .then((res) => res.json())\n  .then((data) => console.log(data))\n  .catch((err) => console.error(err));',
      },
      {
        id: 8,
        question: 'What is async/await?',
        answer:
          'async/await is syntax built on promises that makes asynchronous code easier to read and maintain.',
        code: 'async function loadData() {\n  try {\n    const res = await fetch("/api/data");\n    const data = await res.json();\n    console.log(data);\n  } catch (e) {\n    console.error(e);\n  }\n}',
      },
      {
        id: 9,
        question: 'What is hoisting in JavaScript?',
        answer:
          'Hoisting is JavaScript behavior where declarations are moved to the top of their scope during compilation.',
        code: 'console.log(a); // undefined\nvar a = 10;\n\n// console.log(b); // ReferenceError\nlet b = 20;',
      },
      {
        id: 10,
        question: 'What is prototype in JavaScript?',
        answer:
          'Every object has an internal prototype used for property lookup and inheritance in JavaScript.',
        code: 'function Person(name) {\n  this.name = name;\n}\nPerson.prototype.sayHi = function () {\n  return `Hi ${this.name}`;\n};',
      },
      {
        id: 11,
        question: 'What is debounce in frontend interviews?',
        answer:
          'Debounce delays function execution until a pause in repeated calls, useful for search input and resize handlers.',
        code: 'function debounce(fn, delay) {\n  let t;\n  return (...args) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...args), delay);\n  };\n}',
      },
      {
        id: 12,
        question: 'How do modules work in JavaScript?',
        answer:
          'Modules split code into reusable files using export/import syntax, enabling better organization and tree-shaking.',
        code: '// math.js\nexport const add = (a, b) => a + b;\n\n// app.js\nimport { add } from "./math.js";\nconsole.log(add(2, 3));',
      },
    ],
  },
  {
    slug: 'python',
    title: 'Python',
    description: 'A versatile language used for automation, backend services, and data work.',
    questions: [
      {
        id: 1,
        question: 'Why is Python popular?',
        answer:
          'Python is popular due to simple syntax, huge library ecosystem, readability, and strong support for web, automation, data, and AI.',
        code: 'print("Hello, Python")',
      },
      {
        id: 2,
        question: 'What are lists, tuples, and sets in Python?',
        answer:
          'List is mutable ordered collection, tuple is immutable ordered collection, and set is unordered unique collection.',
        code: 'nums = [1, 2, 2]\ncoords = (10, 20)\nunique = {1, 2, 2}\nprint(unique)  # {1, 2}',
      },
      {
        id: 3,
        question: 'What is the difference between deep copy and shallow copy?',
        answer:
          'Shallow copy copies outer object only, while deep copy recursively copies nested objects as well.',
        code: 'import copy\n\na = [[1, 2], [3, 4]]\nb = copy.copy(a)\nc = copy.deepcopy(a)',
      },
      {
        id: 4,
        question: 'What are *args and **kwargs?',
        answer:
          '*args accepts variable positional arguments and **kwargs accepts variable keyword arguments in function definitions.',
        code: 'def demo(*args, **kwargs):\n    print(args)\n    print(kwargs)\n\ndemo(1, 2, name="ashu")',
      },
      {
        id: 5,
        question: 'What is list comprehension?',
        answer:
          'List comprehension is a concise way to create lists using a single expression with optional filtering.',
        code: 'squares = [n * n for n in range(1, 6)]\nevens = [n for n in range(10) if n % 2 == 0]',
      },
      {
        id: 6,
        question: 'What is difference between is and == in Python?',
        answer:
          '== compares value equality while is compares object identity in memory.',
        code: 'a = [1, 2]\nb = [1, 2]\nprint(a == b)  # True\nprint(a is b)  # False',
      },
      {
        id: 7,
        question: 'How does exception handling work in Python?',
        answer:
          'Use try/except/finally blocks to catch runtime errors and run cleanup logic.',
        code: 'try:\n    result = 10 / 0\nexcept ZeroDivisionError as e:\n    print("Error:", e)\nfinally:\n    print("Cleanup")',
      },
      {
        id: 8,
        question: 'What are decorators in Python?',
        answer:
          'Decorators wrap functions to add reusable behavior like logging, auth checks, or timing without modifying original logic.',
        code: 'def logger(fn):\n    def wrapper(*args, **kwargs):\n        print("calling", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@logger\ndef add(a, b):\n    return a + b',
      },
      {
        id: 9,
        question: 'What is lambda function in Python?',
        answer:
          'Lambda is a small anonymous function often used with map, filter, and sorting helpers.',
        code: 'nums = [1, 2, 3]\ndoubled = list(map(lambda x: x * 2, nums))',
      },
      {
        id: 10,
        question: 'What is difference between classmethod and staticmethod?',
        answer:
          'classmethod receives cls and can access class state; staticmethod receives no implicit first argument and behaves like a namespace utility.',
        code: 'class User:\n    count = 0\n\n    @classmethod\n    def total(cls):\n        return cls.count\n\n    @staticmethod\n    def is_valid(name):\n        return len(name) > 0',
      },
      {
        id: 11,
        question: 'How do virtual environments help in Python?',
        answer:
          'Virtual environments isolate project dependencies so package versions do not conflict across projects.',
        code: '# Create and activate\n# python -m venv .venv\n# .venv\\Scripts\\activate\n# pip install -r requirements.txt',
      },
      {
        id: 12,
        question: 'What is __name__ == "__main__" used for?',
        answer:
          'It ensures specific code runs only when the file is executed directly, not when imported as a module.',
        code: 'def main():\n    print("Run script")\n\nif __name__ == "__main__":\n    main()',
      },
    ],
  },
];

export default technologyCards;
