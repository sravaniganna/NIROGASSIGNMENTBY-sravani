import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

type Doctor = {
  id: number;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
  slots: string[];
};

const DoctorProfile: React.FC = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    fetch(`https://nirog-backend.onrender.com/api/doctors/${id}`)
      .then(res => res.json())
      .then(data => setDoctor(data));
  }, [id]);

  if (!doctor) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <img src={doctor.image} alt={doctor.name} className="w-32 h-32 rounded-full mx-auto" />
      <h2 className="text-xl font-bold text-center mt-4">{doctor.name}</h2>
      <p className="text-center text-gray-600">{doctor.specialization}</p>
      <p className="text-center mt-2">
        Status:{' '}
        <span className={doctor.available ? 'text-green-600' : 'text-red-500'}>
          {doctor.available ? 'Available' : 'Unavailable'}
        </span>
      </p>
      {doctor.available && (
        <div className="text-center mt-4">
          <Link to={`/book/${doctor.id}`}>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Book Appointment
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default DoctorProfile;