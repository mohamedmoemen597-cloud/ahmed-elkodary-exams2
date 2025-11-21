import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Login: React.FC = () => {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [group, setGroup] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AppContext);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code || !group) {
      setError('يرجى ملء جميع الحقول.');
      return;
    }
    setError('');
    login({ name, code, group });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen -mt-16">
        <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">منصة امتحانات العلوم</h1>
            <p className="text-lg text-gray-500 mt-2">بإشراف أ. أحمد الخضري</p>
        </div>
      <div className="w-full max-w-md glass-card p-8 rounded-2xl shadow-2xl shadow-blue-500/10 border">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">تسجيل الدخول لبدء رحلتك</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="اكتب اسمك هنا"
            />
          </div>
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">كود الطالب</label>
            <input
              id="code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="الكود الخاص بك"
            />
          </div>
          <div>
            <label htmlFor="group" className="block text-sm font-medium text-gray-700 mb-2">المجموعة</label>
            <input
              id="group"
              type="text"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="اسم مجموعتك"
            />
          </div>
          {error && <p className="text-red-600 bg-red-100 p-3 rounded-lg text-sm text-center">{error}</p>}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all transform hover:-translate-y-1 shadow-lg"
          >
            ابدأ الآن
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;