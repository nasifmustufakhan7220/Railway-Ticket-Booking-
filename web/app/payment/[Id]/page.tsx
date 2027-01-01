
import PaymentPageForm from "@/components/payments/PaymentPageForm"
import { getBookingById, getBookingWithAmount } from "@/lib/server/booking"
import { getSessionUser } from "@/lib/server/session"
import { notFound, redirect } from "next/navigation"
import React from "react"

const PaymentDetailsPage = async ({ params }: { params: { Id: string } }) => {
  const { Id } = await params
  const user = await getSessionUser();

  if(!user){
    redirect("/login");
  }

  if(user.role !== "PASSENGER"){
    redirect("/");
  }

  if(!Id){
    notFound();
  }

  const response = await getBookingById(Id);
  console.log("response",response);

  if(!response.ok){
    notFound();
  }
  const train = await getBookingWithAmount(Id);
  console.log("train",train);
  if(!train.ok){
    notFound();
  }



  return (
    <div>
      <PaymentPageForm response={response} train={train} />
    </div>
  )
}

export default PaymentDetailsPage
