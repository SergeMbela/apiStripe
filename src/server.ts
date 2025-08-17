import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import paymentRoutes from './routes/paymentRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3005;

// Configuration CORS
app.use(cors({
  origin: [
    'http://localhost:4200',
    'https://33995-firebase-ui-aksantinet-1755344105629.cluster-cbeiita7rbe7iuwhvjs5zww2i4.cloudworkstations.dev'
  ],
  methods: ['GET', 'POST'],
  credentials: true
}));

app.use(express.json());
app.use('/', paymentRoutes);

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});