import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState(null);
  const [selectedPackageForBooking, setSelectedPackageForBooking] = useState(null);
  const [activeOffers, setActiveOffers] = useState([]);
  const [notificationsCount, setNotificationsCount] = useState(2);

  const startBookingService = (service) => {
    setSelectedServiceForBooking(service);
    setSelectedPackageForBooking(null);
  };

  const startBookingPackage = (pkg) => {
    setSelectedPackageForBooking(pkg);
    setSelectedServiceForBooking(null);
  };

  const clearBookingSelection = () => {
    setSelectedServiceForBooking(null);
    setSelectedPackageForBooking(null);
  };

  return (
    <AppContext.Provider value={{
      selectedServiceForBooking,
      selectedPackageForBooking,
      startBookingService,
      startBookingPackage,
      clearBookingSelection,
      activeOffers,
      setActiveOffers,
      notificationsCount,
      setNotificationsCount
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
