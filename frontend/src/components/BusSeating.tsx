import React, { useState } from "react";
import { Armchair, ChevronRight, AlertCircle } from "lucide-react";

interface Seat {
  id: string;
  number: string;
  status: "available" | "selected" | "booked";
  price: number;
}

interface Props {
  busId: string;
  operator: string;
  type: string;
  basePrice: number;
  fromCity: string;
  toCity: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  onConfirmBooking: (seats: string[], totalCost: number) => void;
}

export const BusSeating: React.FC<Props> = ({
  busId,
  operator,
  type,
  basePrice,
  fromCity,
  toCity,
  date,
  departureTime,
  arrivalTime,
  onConfirmBooking,
}) => {
  // Generate mock seats grid (6 rows of 4 seats)
  const [seats, setSeats] = useState<Seat[]>(() => {
    const rows = ["A", "B", "C", "D", "E", "F"];
    const initialSeats: Seat[] = [];
    rows.forEach((row) => {
      for (let i = 1; i <= 4; i++) {
        // Pre-book around 30% of seats randomly
        const isBooked = Math.random() < 0.3;
        initialSeats.push({
          id: `${row}${i}`,
          number: `${row}${i}`,
          status: isBooked ? "booked" : "available",
          price: basePrice + (row === "A" || row === "B" ? 100 : 0), // Front rows have premium pricing
        });
      }
    });
    return initialSeats;
  });

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const handleSeatClick = (seatId: string) => {
    const seat = seats.find((s) => s.id === seatId);
    if (!seat || seat.status === "booked") return;

    let updatedSelected = [...selectedSeats];
    const isAlreadySelected = selectedSeats.includes(seatId);

    if (isAlreadySelected) {
      updatedSelected = updatedSelected.filter((id) => id !== seatId);
    } else {
      updatedSelected.push(seatId);
    }

    setSelectedSeats(updatedSelected);
    
    // Update seat status locally
    setSeats(
      seats.map((s) => {
        if (s.id === seatId) {
          return { ...s, status: isAlreadySelected ? "available" : "selected" };
        }
        return s;
      })
    );
  };

  const calculateTotal = () => {
    return selectedSeats.reduce((sum, seatId) => {
      const seat = seats.find((s) => s.id === seatId);
      return sum + (seat ? seat.price : 0);
    }, 0);
  };

  const handleBooking = () => {
    if (selectedSeats.length === 0) return;
    const totalCost = calculateTotal();
    onConfirmBooking(selectedSeats, totalCost);
    
    // Reset selection
    setSeats(
      seats.map((s) => {
        if (selectedSeats.includes(s.id)) {
          return { ...s, status: "booked" };
        }
        return s;
      })
    );
    setSelectedSeats([]);
  };

  return (
    <div className="card glass-card p-6 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Seat Selection Panel */}
      <div className="flex flex-col items-center">
        <h4 className="text-sm font-bold text-slate-200 mb-4 border-b border-slate-800 pb-2 w-full text-center">
          Coach Seating Layout
        </h4>
        
        {/* Bus Deck */}
        <div className="w-56 border-2 border-slate-800 bg-slate-950/40 rounded-3xl p-4 relative">
          {/* Driver Cockpit */}
          <div className="flex justify-between items-center border-b border-dashed border-slate-800 pb-4 mb-6">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Front of Bus</span>
            <div className="w-6 h-6 rounded-full border border-slate-700 flex items-center justify-center text-slate-500 text-xs font-black">
              D
            </div>
          </div>

          {/* Seats Grid */}
          <div className="grid grid-cols-4 gap-y-4 gap-x-2 justify-items-center">
            {seats.map((seat, index) => {
              const isSelected = selectedSeats.includes(seat.id);
              const isBooked = seat.status === "booked";
              
              let seatColor = "text-slate-600 hover:text-slate-400";
              if (isSelected) seatColor = "text-amber-500 hover:text-amber-400";
              else if (isBooked) seatColor = "text-red-950 cursor-not-allowed";
              
              return (
                <div key={seat.id} className="relative flex flex-col items-center">
                  <button
                    disabled={isBooked}
                    onClick={() => handleSeatClick(seat.id)}
                    className={`transition-transform duration-150 ${seatColor} ${!isBooked ? "hover:scale-110 active:scale-95" : ""}`}
                    title={`Seat ${seat.number} - ₹${seat.price}`}
                  >
                    <Armchair className="w-8 h-8" />
                  </button>
                  <span className="text-[8px] text-slate-500 absolute top-2.5 font-bold pointer-events-none">
                    {seat.number}
                  </span>
                  {/* Row gap after column 2 */}
                  {index % 4 === 1 && <div className="col-span-4 w-4"></div>}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-[9px] flex justify-between text-slate-500 border-t border-slate-800/60 pt-4">
            <div className="flex items-center gap-1"><Armchair className="w-4 h-4 text-slate-500" /> Free</div>
            <div className="flex items-center gap-1"><Armchair className="w-4 h-4 text-amber-500" /> Select</div>
            <div className="flex items-center gap-1"><Armchair className="w-4 h-4 text-red-950" /> Booked</div>
          </div>
        </div>
      </div>

      {/* Ticket Details Summary */}
      <div className="flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-extrabold text-slate-200 mb-3 border-b border-slate-800 pb-2">
            Ticket Summary
          </h4>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Operator:</span>
              <strong className="text-slate-200">{operator} ({busId})</strong>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Coach Type:</span>
              <span className="text-slate-300 bg-slate-800 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                {type}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Route:</span>
              <strong className="text-amber-500 flex items-center gap-1">
                {fromCity} <ChevronRight className="w-3.5 h-3.5" /> {toCity}
              </strong>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Departure:</span>
              <span className="text-slate-300">{date} at {departureTime}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Arrival (Est):</span>
              <span className="text-slate-400">{arrivalTime}</span>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="flex justify-between items-center text-xs mb-2">
              <span className="text-slate-400">Selected Seats:</span>
              <strong className="text-slate-100">{selectedSeats.length > 0 ? selectedSeats.join(", ") : "-"}</strong>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-slate-800/40">
              <span className="text-slate-400">Total Price:</span>
              <strong className="text-base text-emerald-400 font-extrabold">₹{calculateTotal()}</strong>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-1.5 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px]">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
            <span>Premium front rows (A & B) feature extra legroom and carry a ₹100 surcharge.</span>
          </div>
        </div>

        <button
          onClick={handleBooking}
          disabled={selectedSeats.length === 0}
          className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all text-center mt-6 ${
            selectedSeats.length > 0
              ? "bg-emerald-500 hover:bg-emerald-600 text-slate-900 cursor-pointer"
              : "bg-slate-800 text-slate-500 cursor-not-allowed"
          }`}
        >
          Reserve Seats & Print Pass
        </button>
      </div>
    </div>
  );
};
