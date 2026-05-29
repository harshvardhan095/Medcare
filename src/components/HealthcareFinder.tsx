import React, { useState } from "react";
import { Clinic, CLINICS } from "../data/clinicalData";
import { MapPin, Phone, Clock, Star, Search, ShieldCheck, Check, CalendarDays, X } from "lucide-react";

interface HealthcareFinderProps {
  onBookAppointment: (clinicName: string, date: string, time: string) => void;
}

export default function HealthcareFinder({ onBookAppointment }: HealthcareFinderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [bookingClinic, setBookingClinic] = useState<Clinic | null>(null);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);
  
  const [bookDate, setBookDate] = useState("");
  const [bookTime, setBookTime] = useState("10:00 AM");

  const specialties = ["All", "General Medicine / Family Care", "Cardiology / Vascular Surgery", "Pediatrics / Clinical Allergy", "Dermatology", "Neurology"];

  const filteredClinics = CLINICS.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === "All" || c.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const handleTriggerBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingClinic || !bookDate || !bookTime) return;
    
    // Convert date string to readable format
    const formattedDate = new Date(bookDate).toLocaleDateString([], { month: "short", day: "numeric" });
    onBookAppointment(bookingClinic.name, formattedDate, bookTime);
    
    setSuccessInfo(`Successfully scheduled appointment at ${bookingClinic.name} for ${formattedDate} at ${bookTime}!`);
    setBookingClinic(null);
    setBookDate("");
    
    setTimeout(() => {
      setSuccessInfo(null);
    }, 5000);
  };

  return (
    <div className="space-y-6" id="healthcare-finder-root">
      
      {/* Banner Intro */}
      <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-md">
        <div className="space-y-1 z-10 relative">
          <span className="text-[10px] font-bold text-teal-300 uppercase tracking-widest bg-white/10 px-2 py-0.5 rounded border border-white/5 inline-block">
            Clinical Practitioner Locators
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">Search Nearby Verified Healthcare Doctors</h2>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            Locate approved specialized hospitals, cardiac treatment centers, and pediatric facilities. Instantly schedule structured consult evaluations.
          </p>
        </div>
      </div>

      {successInfo && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2.5 animate-bounce">
          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
          <p className="font-semibold">{successInfo}</p>
        </div>
      )}

      {/* Filter Toolbar */}
      <div className="bg-white p-4.5 border border-slate-100 rounded-2xl shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by clinic name, address or custom specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:border-[#008080] focus:outline-none text-slate-700"
            />
          </div>
          <div className="relative">
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full p-2.5 text-xs border border-slate-200 rounded-xl bg-white text-slate-700 focus:outline-none"
            >
              <option value="All">All Specialties</option>
              {specialties.slice(1).map((spec) => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Horizontal Category Scroller */}
        <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none">
          {specialties.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`text-[10px] sm:text-[10.5px] px-3 py-1.5 rounded-lg border font-bold transition shrink-0 ${
                selectedSpecialty === spec
                  ? "bg-teal-50 border-teal-200 text-[#008080]"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Clinic entries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredClinics.length === 0 ? (
          <div className="col-span-2 bg-white rounded-2xl border border-dashed border-slate-200 py-12 text-center text-slate-400 space-y-2 select-none">
            <Star className="w-10 h-10 mx-auto opacity-30 animate-pulse" />
            <p className="text-xs font-bold text-slate-600">No clinics matched your query</p>
            <p className="text-[10px] text-slate-400">Try modifying your filter keyword or check your spelling.</p>
          </div>
        ) : (
          filteredClinics.map((cli) => (
            <div 
              key={cli.id}
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:border-teal-150 hover:shadow-md/50 transition flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Header title */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-teal-600 tracking-wider bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
                      {cli.specialty}
                    </span>
                    <h3 className="text-xs sm:text-xs font-extrabold text-slate-800 mt-2 tracking-tight group-hover:text-[#008080] transition-colors leading-snug">
                      {cli.name}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-1 text-slate-700 shrink-0">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-[10.5px] font-bold font-mono text-slate-800">{cli.rating}</span>
                  </div>
                </div>

                {/* Details list */}
                <div className="space-y-2 mt-4 text-[11px] text-slate-500 font-medium">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{cli.address}</span>
                  </div>
                  
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-emerald-600 font-semibold">{cli.hours}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{cli.phone}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="border-t border-slate-50 pt-3 flex items-center justify-between gap-4">
                <span className="text-[10px] text-slate-400 font-mono font-medium">{cli.distance}</span>
                <button
                  onClick={() => setBookingClinic(cli)}
                  className="px-4 py-2 bg-[#008080] hover:bg-teal-600 text-white text-[10.5px] font-bold rounded-xl transition flex items-center gap-1.5 shadow-sm"
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  Book Appointment
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Easy Booking Dialog Modulate */}
      {bookingClinic && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-sm w-full p-6 space-y-4 animate-scale-up">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-bold text-slate-800">Schedule Consult</h3>
                <p className="text-[10px] text-slate-400 font-medium">{bookingClinic.name}</p>
              </div>
              <button 
                onClick={() => setBookingClinic(null)}
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-400 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleTriggerBookingSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Choose Date</label>
                <input
                  type="date"
                  required
                  value={bookDate}
                  onChange={(e) => setBookDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg text-slate-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Time Slot</label>
                <select
                  value={bookTime}
                  onChange={(e) => setBookTime(e.target.value)}
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700 font-mono"
                >
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:30 PM">03:30 PM</option>
                  <option value="05:00 PM">05:00 PM</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#008080] hover:bg-teal-600 text-white text-[11px] font-bold rounded-xl transition shadow-sm"
              >
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
