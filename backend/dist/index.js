"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
const doctors = [
    {
        id: 1,
        name: 'Dr. Aarti Sharma',
        specialization: 'Cardiologist',
        image: 'https://via.placeholder.com/150',
        available: true,
        slots: ['2025-08-05T10:00', '2025-08-05T12:00']
    },
    {
        id: 2,
        name: 'Dr. Rohit Mehta',
        specialization: 'Dermatologist',
        image: 'https://via.placeholder.com/150',
        available: false,
        slots: []
    }
];
app.get('/api/doctors', (_req, res) => {
    res.json(doctors);
});
app.get('/api/doctors/:id', (req, res) => {
    const doctor = doctors.find(d => d.id === parseInt(req.params.id));
    doctor ? res.json(doctor) : res.status(404).json({ error: 'Doctor not found' });
});
app.post('/api/appointments', (req, res) => {
    const { doctorId, name, email, datetime } = req.body;
    res.json({ success: true, message: `Appointment booked for ${name} with doctor ID ${doctorId} at ${datetime}` });
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
