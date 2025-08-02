
# Shopping Cart MERN App

Hey there! 👋 This is a simple shopping cart app I built using the MERN stack (MongoDB, Express, React, Node.js). I wanted to learn more about fullstack development and thought, why not make something useful? So here it is—a basic e-commerce cart system. I tried to keep things clean, but you might find a few rough edges (and maybe a TODO or two 😅).


## Features
- User registration and login (only one session per user, for now)
- List items, add to cart, checkout, and see your order history
- Cart and order flows (I tried to match the requirements as best as I could)
- Alerts/toasts for all important actions (because feedback is nice)
- Responsive, modern UI (I spent some time on this, but it’s not perfect)


## How to Run This Thing

### Backend
1. `cd backend`
2. `npm install`
3. `npm start` (should run on port 5000)

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start` (should run on port 3000)

If you run into issues, try deleting `node_modules` and reinstalling. Or just ask me!


## API Endpoints (for the curious)
- POST /users — Create user
- GET /users — List users
- POST /users/login — Login
- POST /items — Create item
- GET /items — List items
- POST /carts — Add item to cart
- GET /carts — List all carts
- POST /orders — Convert cart to order
- GET /orders — List all orders


## Notes
- All cart/order endpoints need a user token (see the frontend for how it works)
- There’s a Postman collection if you want to test the API directly
- If you spot a bug, let me know or open an issue. I’m still learning!

---

Thanks for checking this out! If you use it or improve it, let me know. 😊
