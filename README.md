## Learning Objectives

- Splitting applications into components.
- Initialising and updating state.
- Sharing state between components by "lifting it up"
- What are Fragments and why are they are necessary.
- Event handling

## Project setup

1. Navigate to the directory where you want to create your project.
2. Run `npm create vite@latest`
3. Select: _**React**_
4. Select: _**JavaScript**_
5. Follow terminal instructions
6. Run `npm run dev` to ensure the project dev server starts correctly.
7. Delete everything in:
   1. `src/App.css`
   2. `src/App.jsx`
   3. `src/index.css`
8. Create a `components` directory within `src`

## Components

## Counter

1. Create a new component `Counter` in `components/Counter/Counter.jsx`
2. Import `useState` from _react_
3. Declare the state for the count and a function for updating the count through `const [count, setCount] = useState(0)`.
4. Create a new fragment in the return of `Counter` and display the current count.
5. Create a function to increment the count called `incrementCount`.
6. In the function body, call `setCount(prev => prev + 1)` to increment the count.
7. Create a button and set the button's `onClick` attribute to `incrementCount`.
8. Create another button to decrement the count, and this time declare an anonymous inline function to decrease the count by 1.
9. In `App.jsx` render the `Counter` component within `<main>` tags.

## CountDisplay

1. Create a new component to display the current count in `components/CountDisplay/CountDisplay.jsx`
2. Create a prop on `CountDisplay` named `currentCount`
3. In return statement, display the `currentCounter` value inside an appropriate HTML tag.
4. Refactor `Counter.jsx` to use`CounterDisplay` and pass in the count as a prop.

## CountButton

1. Create a new component to update the count in `components/CountDisplay/CountDisplay.jsx
2. Create two props on the component:
   1. The `updateFunction` function.
   2. The `labelText` of the button.
3. Assign the `updateFunction` prop to the button's `onClick` attribute.
4. Assign the `labelText` to the button's text.
5. Refactor `Counter.jsx` to use `CountButton` three times:
   1. To increment the count
   2. To decrement the count
   3. To reset the count to 0.

## Apply styling

1. Copy and paste the example `index.css` into your `index.css`.
2. Create CSS module files for Counter, CountDisplay and CountButton and copy the example CSS files respectively.
3. Add the class names to the respective components for each.
