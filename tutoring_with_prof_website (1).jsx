import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, CreditCard, Users, Calendar, Star, Download, Lock, MessageCircle } from "lucide-react";

export default function TutoringWithProf() {
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);

  const grades = [5, 6, 7, 8, 9, 10];

  const resources = [
    { title: "Algebra Worksheet", paid: true },
    { title: "Exam Revision Notes", paid: true },
    { title: "Study Tips Guide", paid: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-4 md:p-8">
      {/* Logo & Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-white text-indigo-700 font-bold px-3 py-2 rounded-2xl text-lg">TP</div>
          <div>
            <h1 className="text-2xl font-bold">Tutoring with Prof</h1>
            <p className="text-xs opacity-80">Learn • Grow • Succeed</p>
          </div>
        </div>

        <button
          onClick={() => setLoggedIn(!loggedIn)}
          className="bg-white text-indigo-700 px-4 py-2 rounded-xl font-semibold"
        >
          {loggedIn ? "Logout" : "Login"}
        </button>
      </header>

      {/* Navigation */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { title: "Book Session", icon: Calendar },
          { title: "Paid Resources", icon: CreditCard },
          { title: "Free Resources", icon: BookOpen },
          { title: "About", icon: Users },
        ].map((item, index) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            key={index}
            className="bg-white text-indigo-700 p-4 rounded-2xl shadow text-center"
          >
            <item.icon className="mx-auto" />
            <p className="text-sm font-semibold mt-2">{item.title}</p>
          </motion.div>
        ))}
      </div>

      {/* Grades */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-3">Browse by Grade</h2>
        <div className="flex flex-wrap gap-3">
          {grades.map((grade) => (
            <button
              key={grade}
              onClick={() => setSelectedGrade(grade)}
              className={`px-4 py-2 rounded-xl font-semibold ${
                selectedGrade === grade
                  ? "bg-white text-indigo-700"
                  : "bg-indigo-500"
              }`}
            >
              Grade {grade}
            </button>
          ))}
        </div>
      </section>

      {/* Resource Display */}
      {selectedGrade && (
        <section className="bg-white text-gray-800 rounded-2xl p-5 mb-8">
          <h3 className="font-bold text-lg mb-3">Grade {selectedGrade} Resources</h3>
          <div className="space-y-3">
            {resources.map((res, i) => (
              <div key={i} className="flex justify-between items-center border p-3 rounded-xl">
                <span>{res.title}</span>
                {res.paid ? (
                  loggedIn ? (
                    <button className="flex items-center gap-1 text-indigo-600 font-semibold">
                      <Download size={16} /> Download
                    </button>
                  ) : (
                    <button className="flex items-center gap-1 text-red-500">
                      <Lock size={16} /> Buy to Access
                    </button>
                  )
                ) : (
                  <button className="flex items-center gap-1 text-indigo-600 font-semibold">
                    <Download size={16} /> Free
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Payment Info */}
      <section className="bg-white text-gray-800 rounded-2xl p-5 mb-8">
        <h2 className="font-bold text-lg mb-2">Payment Options</h2>
        <p className="text-sm">Secure payments supported:</p>
        <ul className="list-disc ml-5 text-sm mt-2">
          <li>PayFast</li>
          <li>PayPal</li>
          <li>SnapScan</li>
          <li>Bank Deposit / EFT</li>
        </ul>
        <div className="mt-4 text-sm">
          <p className="font-semibold">Banking Details:</p>
          <p>Bank: Capitec</p>
          <p>Account Holder: MR PHILASANDE NCISE</p>
          <p>Account Type: Main Account</p>
          <p>Account Number: 1915644036</p>
          <p>SWIFT/BIC: CABLZAJJ</p>
          <p>Branch Code: 470010</p>
          <p className="mt-2">After payment, send proof of payment via WhatsApp to <strong>065 737 3858</strong> or email <strong>philasande1605@gmail.com</strong>.</p>
        </div>
      </section>

      {/* Booking Section */}
      <section className="bg-white text-gray-800 rounded-2xl p-5 mb-8">
        <h2 className="font-bold text-lg mb-3">Book a Session</h2>
        <p className="text-sm mb-3">One-on-one or group tutoring available.</p>
        <a
          href="https://wa.me/27657373858"
          className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-xl font-semibold"
        >
          <MessageCircle size={18} /> Book via WhatsApp
        </a>
      </section>

      {/* Free Resources */}
      <section className="mb-8">
        <h2 className="font-bold text-lg mb-3">Free Tools for Learners & Teachers</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {["Exam Planner", "Study Timetable", "Lesson Aids"].map((item, i) => (
            <div key={i} className="bg-white text-gray-800 p-4 rounded-2xl">
              <p className="font-semibold">{item}</p>
              <p className="text-xs">Download and use instantly</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mb-8">
        <h2 className="font-bold text-lg mb-3">Student Feedback</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[1, 2, 3].map((t) => (
            <div key={t} className="bg-white text-gray-800 p-4 rounded-2xl">
              <Star className="text-yellow-400 mb-1" />
              <p className="text-sm">My marks improved and I understand maths better!</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-white text-gray-800 rounded-2xl p-5 mb-8">
        <h2 className="font-bold text-lg mb-2">About the Tutor</h2>
        <p className="text-sm">
          "Prof" is dedicated to helping learners build confidence, improve marks, and develop a love for learning. The tutoring approach focuses on understanding, not memorising.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-center text-xs opacity-80 mt-6">
        © {new Date().getFullYear()} Tutoring with Prof
      </footer>
    </div>
  );
}
