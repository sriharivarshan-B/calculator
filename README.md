# Ex.No:06 JavaScript Calculator
## Date:
1-12-2026
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="calculator">
    <div class="top"><h1>Calculator</h1><span class="solar"></span></div>
    <div class="screen">
      <div id="history"></div>
      <div id="display" aria-live="polite">0</div>
    </div>
    <div class="keys">
      <button class="clear" data-key="C">C</button>
      <button class="clear" data-key="DEL">DEL</button>
      <button class="op wide" data-key="/">÷</button>
      <button data-key="7">7</button><button data-key="8">8</button><button data-key="9">9</button>
      <button class="op" data-key="*">×</button>
      <button data-key="4">4</button><button data-key="5">5</button><button data-key="6">6</button>
      <button class="op" data-key="-">−</button>
      <button data-key="1">1</button><button data-key="2">2</button><button data-key="3">3</button>
      <button class="op" data-key="+">+</button>
      <button class="zero" data-key="0">0</button><button data-key=".">.</button>
      <button class="equals" data-key="=">=</button>
    </div>
  </main>
  <footer>Designed by SRIHARIVARSHAN</footer>
  <script src="script.js"></script>
</body>
</html>

```



## OUTPUT
<img width="1912" height="1075" alt="Screenshot 2026-12-13 203718" src="https://github.com/user-attachments/assets/69a058de-0538-42cc-922b-40f72f5892a0" />


## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
