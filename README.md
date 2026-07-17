## 📢 React Toastify Setup

### 1. Install React Toastify

```bash
npm install react-toastify
```

---

### 2. Import toastify CSS and the ToastContainer component in your App.js file:

```javascript
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
```

---

### 3. In your component where you want to display the toast, import toast from react-toastify:

```javascript
import { toast } from 'react-toastify';
```

---

### 4. To display the toast, call the toast function with a message as its argument. For example, to display a success message:

Use the `toast` function to show notifications.

```javascript
toast.success('Item added to cart!');
```

---

### 5. Finally, add the ToastContainer component at the bottom of your App.js file to display the toasts:

Place the `ToastContainer` component near the root of your application (usually in `App.js`).

```javascript
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className="App">
      <h1>Welcome to my React App</h1>

      <button onClick={() => toast.success('Item added to cart!')}>
        Add to Cart
      </button>

      <ToastContainer />
    </div>
  );
}

export default App;
```

---


# React Icons

React Icons is a popular library that provides thousands of icons from popular icon packs such as:

- Font Awesome
- Material Design Icons
- Bootstrap Icons
- Heroicons
- Remix Icons
- And many more...

## 📦 Installation

Install React Icons using npm:

```bash
npm install react-icons
```

## 📥 Import an Icon

Import the required icon from its icon pack.

Example:

```jsx
import { FaThumbsUp } from "react-icons/fa";
```

## 🚀 Usage

Use the imported icon like any other React component.

```jsx
import { FaThumbsUp } from "react-icons/fa";

function App() {
  return (
    <div>
      <h1>Hello World!</h1>
      <FaThumbsUp />
    </div>
  );
}

export default App;
```



## 4. Customize Icon Appearance

You can customize the icon's appearance by passing props to the icon component. For example, to change the color and size of the icon:

```jsx
function App() {
  return (
    <div>
      <h1>Hello World!</h1>
      <FaThumbsUp color="green" size="2em" />
    </div>
  );
}

export default App;
```

That's it! You can now use any icon from the **React Icons** library in your React application. For more information and additional options, refer to the official React Icons documentation.
