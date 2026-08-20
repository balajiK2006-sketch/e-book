import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const INITIAL_ORDERS = [
  {
    id: 'ORD-8942-BN',
    date: '2026-08-14',
    status: 'Delivered',
    statusStep: 5, // 1: Placed, 2: Confirmed, 3: Packed, 4: In Transit, 5: Delivered
    estimatedDelivery: 'August 17, 2026',
    trackingNumber: 'BN-TRK-7849102',
    carrier: 'BookNest Express Prime',
    paymentMethod: 'Credit Card (ending in 4242)',
    paymentStatus: 'Paid',
    customerInfo: {
      fullName: 'Sarah Mitchell',
      email: 'sarah.mitchell@example.com',
      phone: '+1 (555) 234-5678'
    },
    shippingAddress: {
      fullName: 'Sarah Mitchell',
      street: '742 Evergreen Terrace, Apt 4B',
      city: 'Seattle',
      state: 'Washington',
      pincode: '98101',
      phone: '+1 (555) 234-5678'
    },
    items: [
      {
        id: 'b-1',
        title: 'The Midnight Library',
        author: 'Matt Haig',
        coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=80',
        price: 17.49,
        quantity: 1,
        format: 'Hardcover'
      },
      {
        id: 'b-13',
        title: 'Atomic Habits: Tiny Changes, Remarkable Results',
        author: 'James Clear',
        coverImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=700&q=80',
        price: 16.99,
        quantity: 1,
        format: 'Hardcover'
      }
    ],
    pricing: {
      subtotal: 34.48,
      discount: 0,
      shipping: 4.99,
      tax: 1.72,
      total: 41.19
    },
    timeline: [
      { status: 'Order Placed', time: 'Aug 14, 2026 - 10:30 AM', completed: true },
      { status: 'Order Confirmed', time: 'Aug 14, 2026 - 11:15 AM', completed: true },
      { status: 'Packed at Hub', time: 'Aug 15, 2026 - 02:00 PM', completed: true },
      { status: 'In Transit', time: 'Aug 16, 2026 - 08:45 AM', completed: true },
      { status: 'Delivered', time: 'Aug 17, 2026 - 01:20 PM', completed: true }
    ]
  },
  {
    id: 'ORD-9104-BN',
    date: '2026-08-18',
    status: 'In Transit',
    statusStep: 4,
    estimatedDelivery: 'Tomorrow, 2:00 PM',
    trackingNumber: 'BN-TRK-9902341',
    carrier: 'BookNest FastTrack',
    paymentMethod: 'UPI (sarah@oksbi)',
    paymentStatus: 'Paid',
    customerInfo: {
      fullName: 'Sarah Mitchell',
      email: 'sarah.mitchell@example.com',
      phone: '+1 (555) 234-5678'
    },
    shippingAddress: {
      fullName: 'Sarah Mitchell',
      street: '742 Evergreen Terrace, Apt 4B',
      city: 'Seattle',
      state: 'Washington',
      pincode: '98101',
      phone: '+1 (555) 234-5678'
    },
    items: [
      {
        id: 'b-5',
        title: 'Clean Code: Agile Software Craftsmanship',
        author: 'Robert C. Martin',
        coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80',
        price: 38.50,
        quantity: 1,
        format: 'Paperback'
      }
    ],
    pricing: {
      subtotal: 38.50,
      discount: 3.85,
      shipping: 0.00,
      tax: 1.73,
      total: 36.38
    },
    timeline: [
      { status: 'Order Placed', time: 'Aug 18, 2026 - 09:12 AM', completed: true },
      { status: 'Order Confirmed', time: 'Aug 18, 2026 - 09:30 AM', completed: true },
      { status: 'Packed at Hub', time: 'Aug 18, 2026 - 04:00 PM', completed: true },
      { status: 'In Transit', time: 'Aug 19, 2026 - 07:00 AM', completed: true },
      { status: 'Delivered', time: 'Estimated Aug 20, 2026', completed: false }
    ]
  }
];

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const { addToast } = useToast();

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('booknest_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse orders', e);
      }
    }
    return INITIAL_ORDERS;
  });

  useEffect(() => {
    localStorage.setItem('booknest_orders', JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (orderData) => {
    const orderNumber = 'ORD-' + Math.floor(1000 + Math.random() * 9000) + '-BN';
    const trackingNumber = 'BN-TRK-' + Math.floor(1000000 + Math.random() * 9000000);
    const today = new Date().toISOString().split('T')[0];

    const newOrder = {
      id: orderNumber,
      date: today,
      status: 'Confirmed',
      statusStep: 2,
      estimatedDelivery: 'Within 2-3 Business Days',
      trackingNumber,
      carrier: 'BookNest FastTrack Express',
      paymentMethod: orderData.paymentMethod || 'Credit Card',
      paymentStatus: orderData.paymentMethod === 'Cash on Delivery' ? 'Pending on Delivery' : 'Paid',
      customerInfo: orderData.customerInfo,
      shippingAddress: orderData.shippingAddress,
      items: orderData.items.map(item => ({
        id: item.book.id,
        title: item.book.title,
        author: item.book.author,
        coverImage: item.book.coverImage,
        price: item.unitPrice,
        quantity: item.quantity,
        format: item.format
      })),
      pricing: {
        subtotal: orderData.subtotal,
        discount: orderData.discountAmount || 0,
        shipping: orderData.shippingFee,
        tax: orderData.taxAmount,
        total: orderData.totalAmount
      },
      timeline: [
        { status: 'Order Placed', time: 'Just now', completed: true },
        { status: 'Order Confirmed', time: 'Just now', completed: true },
        { status: 'Packed at Hub', time: 'Pending', completed: false },
        { status: 'In Transit', time: 'Pending', completed: false },
        { status: 'Delivered', time: 'Estimated 2-3 days', completed: false }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    addToast(`Order ${orderNumber} placed successfully!`, 'success');
    return newOrder;
  };

  const getOrderById = (id) => orders.find(o => o.id === id);

  const updateOrderStatus = (orderId, newStatus) => {
    const statusSteps = {
      'Placed': 1,
      'Confirmed': 2,
      'Packed': 3,
      'In Transit': 4,
      'Delivered': 5,
      'Cancelled': 0
    };

    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const step = statusSteps[newStatus] || 2;
        const updatedTimeline = order.timeline.map((item, idx) => ({
          ...item,
          completed: idx + 1 <= step
        }));

        return {
          ...order,
          status: newStatus,
          statusStep: step,
          timeline: updatedTimeline
        };
      }
      return order;
    }));

    addToast(`Order ${orderId} updated to ${newStatus}.`, 'info');
  };

  const cancelOrder = (orderId) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          status: 'Cancelled',
          statusStep: 0
        };
      }
      return order;
    }));
    addToast(`Order ${orderId} has been cancelled.`, 'info');
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
        getOrderById,
        updateOrderStatus,
        cancelOrder
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrders must be used within OrderProvider');
  return context;
};
