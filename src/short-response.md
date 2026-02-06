# Short Response Questions

## Question 1: Promise States

What are the three states of a Promise? For each state, explain what it represents and which Promise method (`.then()` or `.catch()`) is used to handle it.

**Your Answer:**

A promise comes in three states: **pending**, which means the function is still processing; **resolved**, which means the function was successful; and **rejected**, which means the function has failed. Two outta of the three states schedule a **callback** to execute. When a promise is resolve its use the `Promise.then()` method, while when a promise is rejected, its use the `Promise.catch()` method.

## Question 2: Callback Hell vs. Promise Chaining

Explain why deeply nested callbacks (callback hell) are problematic, and describe how Promise chaining with `.then()` solves this problem.

**Your Answer:**

Nested callbacks are problematic because they run async operations one after another, making output code more **time-consuming** and harder to **read** and maintain. By chaining promises with `.then()`, we only need to invoke the data if the promise is **resolved**, making the code easier to **execute** and **manage**.

## Question 3: Error Handling with `.catch()`

If you have a chain of three `.then()` calls followed by a single `.catch()`, and the second `.then()` throws an error, what happens? Why is this behavior useful?

**Your Answer:**

When the second `.then()` throws an error, it invokes the `.catch()` callback, because if any of the promises fail, it'll be considered as **rejected**, skipping executing **broken code** and telling the error, **reducing** the time wasted.
