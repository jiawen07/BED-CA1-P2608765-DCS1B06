  import express from "express";
  import userRoutes from './routes/userRoutes.js';
  import userProfileRoutes from './routes/userProfileRoutes.js';
  import dishRoutes from './routes/dishRoutes.js';
  import dishStepRoutes from './routes/dishStepRoutes.js';
  import rewardRoutes from './routes/rewardRoutes.js';
  import orderRoutes from "./routes/orderRoutes.js";
  import playerIngredientRoutes from './routes/playerIngredientRoutes.js';
  import shopItemRoutes from './routes/shopItemRoutes.js';
  import orderIngredientRoutes from './routes/orderIngredientRoutes.js';

  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Register routes
  app.use('/api/users', userRoutes);
  app.use('/api/user-profiles', userProfileRoutes);
  app.use('/api/dishes', dishRoutes);
  app.use('/api/dish-steps', dishStepRoutes);
  app.use('/api/rewards', rewardRoutes);
  app.use("/api/orders", orderRoutes);
  app.use('/api/order-ingredients', orderIngredientRoutes);
  app.use('/api/player-ingredients', playerIngredientRoutes);
  app.use('/api/shop-items', shopItemRoutes);

  // Handle routes that do not exist
  app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
  });

  // Error handling
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
      error: "Internal server error"
    });
  });

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
