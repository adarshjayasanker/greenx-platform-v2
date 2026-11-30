import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health.routes.js';
import enquiryRouter from './routes/enquiry.routes.js';
import errorHandler from './middleware/error.middleware.js';
import authRouter from './routes/auth.routes.js';
import sessionMiddleware from './config/session.js';
import requestId from './middleware/request-id.middleware.js';
import notFound from './middleware/not-found.middleware.js';
import dashboardRouter from './routes/dashboard.routes.js';
import enquiryActivityRouter from './routes/enquiry-activity.routes.js';
import serviceRouter from './routes/service.routes.js';

const app = express();

app.set("trust proxy", 1);

app.use(requestId);
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));
app.use(express.json({limit: "10kb"}));
app.use(sessionMiddleware);

app.use('/health', healthRoutes);
app.use('/enquiry', enquiryRouter);
app.use('/auth', authRouter);
app.use('/dashboard', dashboardRouter);
app.use('/enquiry', enquiryActivityRouter);
app.use('/service', serviceRouter);

app.use(notFound);
app.use(errorHandler);

export default app;