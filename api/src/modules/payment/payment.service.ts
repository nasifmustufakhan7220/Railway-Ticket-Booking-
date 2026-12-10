import { paymentCollection, type Payment } from "./payment.model.ts";

const loadAllPayments = async(): Promise<Payment[]>=>{
    return paymentCollection.find().toArray();
}


export default{
    loadAllPayments
}