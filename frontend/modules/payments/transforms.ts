import type { Payment } from './schemas';

export interface PaymentDisplayModel {
  id: string;
  studentName: string;
  amount: string;
  status: string;
  statusColor: string;
  month: string;
  paidAt: string;
  raw: Payment;
}

export function toPaymentDisplay(payment: Payment): PaymentDisplayModel {
  return {
    id: payment._id,
    studentName: payment.studentName,
    amount: `₹${payment.amount.toLocaleString()}`,
    status: payment.status,
    statusColor: payment.status === 'Paid' ? 'emerald' : 'amber',
    month: payment.month,
    paidAt: new Date(payment.paidAt).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric',
    }),
    raw: payment,
  };
}
