import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

type Doctor = {
  id: number;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
};

const DoctorList: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('https://nirog-backend.onrender.com/api/doctors')
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, []);

  const filteredDoctors = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Doctors</h1>
      <input
        type="text"
        placeholder="Search doctor..."
        className="border p-2 w-full mb-4 rounded"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {filteredDoctors.map(doctor => (
        <Link to={`/doctor/${doctor.id}`} key={doctor.id}>
          <div className="p-4 border mb-3 rounded shadow hover:bg-gray-50">
            <div className="flex items-center gap-4">
              <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-full" />
              <div>
                <h2 className="text-lg font-semibold">{doctor.name}</h2>
                <p className="text-gray-600">{doctor.specialization}</p>
                <p className={`text-sm ${doctor.available ? 'text-green-600' : 'text-red-500'}`}>
                  {doctor.available ? 'Available' : 'Unavailable'}
                </p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default DoctorList;