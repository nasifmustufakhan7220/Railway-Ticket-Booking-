import { getApiUrl } from "./api";

export const initPayment = async(bookingId: string)=>{
    const fatch = await fetch(getApiUrl(`/api/v1/payment/init`), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            bookingId
        }),
    });
    
}