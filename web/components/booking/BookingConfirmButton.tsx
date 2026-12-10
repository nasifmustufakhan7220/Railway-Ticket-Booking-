"use client"
import { booking } from '@/lib/server/booking';
import { CreditCard } from 'lucide-react';
import { useRouter } from 'next/navigation';



const BookingConfirmButton = ({ bookingID, passengersName, passengerEmail, passengerCount, totalPrice }: { bookingID: string, passengersName: string, passengerEmail: string, passengerCount: string, totalPrice: number }) => {
    const router = useRouter();
    console.log(bookingID,passengersName,passengerEmail,passengerCount);

    const handelBookingConfirm = async ()=>{
      const response = await booking({bookingID, passengersName, passengerEmail, passengerCount, totalPrice});
      console.log(response);
      router.push(response.url ?? response.message);
    }
    return (
        <div>
            <button
                onClick={handelBookingConfirm}
                type="button"
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-rail-green px-5 text-sm font-semibold text-rail-cream transition-colors hover:bg-rail-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"
              >
                <CreditCard
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.9}
                />
                Continue to payment
              </button>
        </div>
    );
};

export default BookingConfirmButton;