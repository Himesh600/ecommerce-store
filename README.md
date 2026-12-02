# 🛍️ My Store – E-Commerce Website

A modern, responsive e-commerce website built using **HTML, CSS, and Vanilla JavaScript**. Browse products, search for items, manage your shopping cart, and complete a simple checkout process through a clean, dark-themed interface.

## ✨ Features

- **Product Listing:** Browse 10 different products with images, descriptions, and prices.
- **Product Search:** Search products by name or description.
- **Product Details:** View individual product information.
- **Quantity Management:** Increase or decrease product quantities before adding them to the cart.
- **Shopping Cart:** Add and remove products from your cart.
- **Cart Management:** Automatically calculate the total price and display the cart item count.
- **Persistent Cart:** Uses LocalStorage to preserve cart data across page reloads.
- **Checkout:** Enter customer name and address to complete a simulated order.
- **Responsive Design:** Optimized layouts for desktop and mobile devices.
- **Toast Notifications:** Provides feedback when adding products or placing orders.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Functionality and DOM manipulation |
| LocalStorage | Client-side cart persistence |

## 📂 Project Structure

```text
ecommerce-store/
│
├── index.html          # Homepage and product listing
├── product.html        # Product details page
├── cart.html           # Shopping cart page
├── checkout.html       # Checkout page
│
├── style.css           # Website styling
├── script.js           # Application logic
│
└── images/             # Product images and cart icon
    ├── airburds.jpg
    ├── bottle.jpg
    ├── camera.jpg
    ├── chair.jpg
    ├── goggles.jpg
    ├── headphones.jpg
    ├── iphone16.jpg
    ├── keyboard.jpg
    ├── mouse.jpg
    ├── watch.jpg
    └── carticon.png
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd ecommerce-store
```

### 3. Run the Application

Simply open `index.html` in your browser.

Alternatively, use the **Live Server** extension in Visual Studio Code for a better development experience.

No additional dependencies or package installations are required.

## ⚙️ How It Works

1. Products are stored in a JavaScript array containing their IDs, names, prices, descriptions, and image paths.
2. JavaScript dynamically renders product cards on the homepage.
3. Users can search products and navigate to individual product detail pages.
4. Selected products and quantities are stored in the browser's LocalStorage.
5. The cart retrieves stored items and calculates the total price dynamically.
6. During checkout, users enter their name and address.
7. Placing an order clears the cart and displays a confirmation notification.

## 📸 Application Pages

- **Home Page:** Product catalog with search functionality.
- **Product Details:** Individual product information and quantity selection.
- **Shopping Cart:** Selected products, removal options, and order summary.
- **Checkout:** Customer information and order confirmation.

## ⚠️ Limitations

- This is a frontend demonstration project.
- Product data is currently stored in JavaScript rather than a database.
- Cart information is stored locally in the browser.
- Checkout is simulated; no actual payment gateway or order processing backend is integrated.
- User authentication is not implemented.

## 🔮 Future Improvements

- Integrate a backend using Node.js and Express.js.
- Add a database using MongoDB or PostgreSQL.
- Implement user registration and login.
- Integrate a secure payment gateway.
- Add order history and order tracking.
- Implement product categories, sorting, and filtering.

## 👨‍💻 Author

**Himesh Chavda**

B.Tech – Computer Science

GitHub: [Your GitHub Profile](https://github.com/)

---

⭐ If you like this project, consider giving the repository a star!
