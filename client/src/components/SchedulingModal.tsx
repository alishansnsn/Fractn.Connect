import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DayPicker } from "react-day-picker";
import { useState } from "react";
import { cn } from "@/lib/utils";
import "react-day-picker/dist/style.css";
import { Clock, Calendar as CalendarIcon } from "lucide-react";

interface SchedulingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: Date, time: string) => void;
  executiveName: string;
}

const TIME_SLOTS = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", 
  "11:00 AM", "01:00 PM", "01:30 PM", "02:00 PM", 
  "03:30 PM", "04:00 PM"
];

export function SchedulingModal({ isOpen, onClose, onConfirm, executiveName }: SchedulingModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      onConfirm(selectedDate, selectedTime);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] bg-canvas border border-stone p-0 gap-0 overflow-hidden">
        <div className="grid grid-cols-[1.2fr_1fr] h-[500px]">
            {/* Left: Calendar */}
            <div className="p-6 border-r border-stone flex flex-col">
                <DialogHeader className="mb-6 text-left">
                    <DialogTitle className="font-serif text-2xl text-primary">Select a Date</DialogTitle>
                    <p className="text-xs text-muted-foreground">Scheduling with {executiveName}</p>
                </DialogHeader>
                
                <div className="flex-1 flex justify-center">
                    <DayPicker
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        className="p-0 font-sans"
                        modifiersClassNames={{
                            selected: "bg-primary text-white hover:bg-primary hover:text-white rounded-sm",
                            today: "text-primary font-bold"
                        }}
                        styles={{
                            caption: { color: "var(--primary)" },
                            head_cell: { color: "var(--muted-foreground)", fontSize: "0.75rem" },
                            day: { borderRadius: "2px" }
                        }}
                    />
                </div>
            </div>

            {/* Right: Time Slots */}
            <div className="bg-surface p-6 flex flex-col">
                <div className="mb-6 flex items-center gap-2 text-primary">
                    <Clock className="w-4 h-4" />
                    <span className="font-serif text-lg">Available Times</span>
                </div>

                <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                    {selectedDate ? (
                        TIME_SLOTS.map((time) => (
                            <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                className={cn(
                                    "w-full p-3 text-sm border transition-all text-left",
                                    selectedTime === time 
                                        ? "bg-primary text-white border-primary" 
                                        : "bg-canvas border-stone text-primary hover:border-primary/50"
                                )}
                            >
                                {time}
                            </button>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground">Please select a date first.</p>
                    )}
                </div>

                <div className="pt-6 border-t border-stone mt-4">
                    <button 
                        onClick={handleConfirm}
                        disabled={!selectedDate || !selectedTime}
                        className="w-full bg-primary text-white py-3 text-xs uppercase tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Confirm Booking
                    </button>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
